import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CompletionScreen } from './components/screens/CompletionScreen';
import { LanguageProvider } from './context/LanguageContext';
import { getPensionTemplate } from './engine/pensionTemplate';
import * as pdfDocModule from './services/pdfDocument';
import {
  generatePensionPdf,
  PDF_DRAFT_FILENAME,
  PdfGenerationError,
} from './services/pdfDocument';
import { pickPdfFontForText } from './services/pdfFonts';
import type { SupportedLanguageCode } from './types/language';

const VALID_FIXTURE_BY_LANG: Record<
  SupportedLanguageCode,
  Record<string, string>
> = {
  'en-IN': {
    full_name: 'Lakshmi Devi',
    father_or_husband_name: 'Ramanujam',
    date_of_birth: '1952-05-14',
    gender: 'Female',
    village: 'Madurai',
    district: 'Madurai',
    aadhaar_number: '001234567890',
    mobile_number: '9876543210',
    bank_account_number: '000987654321',
  },
  'ta-IN': {
    full_name: 'லட்சுமி தேவி',
    father_or_husband_name: 'ராமானுஜம்',
    date_of_birth: '1952-05-14',
    gender: 'பெண்',
    village: 'மதுரை',
    district: 'மதுரை',
    aadhaar_number: '001234567890',
    mobile_number: '9876543210',
    bank_account_number: '000987654321',
  },
  'kn-IN': {
    full_name: 'ಲಕ್ಷ್ಮಿ ದೇವಿ',
    father_or_husband_name: 'ರಾಮಾನುಜಂ',
    date_of_birth: '1952-05-14',
    gender: 'ಮಹಿಳೆ',
    village: 'ಮೈಸೂರು',
    district: 'ಮೈಸೂರು',
    aadhaar_number: '001234567890',
    mobile_number: '9876543210',
    bank_account_number: '000987654321',
  },
  'hi-IN': {
    full_name: 'लक्ष्मी देवी',
    father_or_husband_name: 'रामानुजम',
    date_of_birth: '1952-05-14',
    gender: 'महिला',
    village: 'रामपुर',
    district: 'वाराणसी',
    aadhaar_number: '001234567890',
    mobile_number: '9876543210',
    bank_account_number: '000987654321',
  },
};

function decodeLatin1(bytes: Uint8Array): string {
  return new TextDecoder('latin1').decode(bytes);
}

describe('SwarSathi Phase 7 Multilingual PDF Generation', () => {
  const template = getPensionTemplate();

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('generates valid A4 PDFs with embedded Noto Sans Unicode fonts across all four languages', () => {
    const langs: SupportedLanguageCode[] = ['ta-IN', 'kn-IN', 'hi-IN', 'en-IN'];

    for (const lang of langs) {
      const result = generatePensionPdf(
        template,
        VALID_FIXTURE_BY_LANG[lang],
        lang,
        {
          saveToFile: false,
          generatedDate: new Date('2026-11-30T00:00:00Z'),
        },
      );

      expect(result.filename).toBe(PDF_DRAFT_FILENAME);
      expect(result.pageCount).toBeGreaterThanOrEqual(1);
      expect(result.maskedSensitiveFields).toBe(true);
      expect(result.embeddedFonts).toEqual(
        expect.arrayContaining([
          'NotoSans',
          'NotoSansTamil',
          'NotoSansKannada',
          'NotoSansDevanagari',
        ]),
      );

      const rawPdf = decodeLatin1(result.bytes);
      expect(rawPdf.startsWith('%PDF-')).toBe(true);
      expect(rawPdf).toContain('NotoSans');
      expect(rawPdf).toContain('NotoSansTamil');
      expect(rawPdf).toContain('NotoSansKannada');
      expect(rawPdf).toContain('NotoSansDevanagari');
    }

    // Verify script-to-font selection for Tamil, Kannada, Hindi, and English
    expect(pickPdfFontForText('லட்சுமி தேவி', 'ta-IN')).toBe('NotoSansTamil');
    expect(pickPdfFontForText('ಲಕ್ಷ್ಮಿ ದೇವಿ', 'kn-IN')).toBe('NotoSansKannada');
    expect(pickPdfFontForText('लक्ष्मी देवी', 'hi-IN')).toBe(
      'NotoSansDevanagari',
    );
    expect(pickPdfFontForText('Lakshmi Devi', 'en-IN')).toBe('NotoSans');
  });

  it('renders all nine fields, declaration, signature space, disclaimer, and masks sensitive values by default', () => {
    const consoleLogSpy = vi.spyOn(console, 'log');

    const result = generatePensionPdf(
      template,
      VALID_FIXTURE_BY_LANG['ta-IN'],
      'ta-IN',
      { saveToFile: false },
    );

    const joined = result.renderedLines.join('\n');
    expect(joined).toContain('லட்சுமி தேவி');
    expect(joined).toContain('ராமானுஜம்');
    expect(joined).toContain('1952-05-14');
    expect(joined).toContain('பெண்');
    expect(joined).toContain('மதுரை');
    expect(joined).toContain('XXXX XXXX 7890');
    expect(joined).toContain('XXXXXX3210');
    expect(joined).toContain('XXXXXXXX4321');
    expect(joined).toContain('விண்ணப்பதாரர் உறுதிமொழி');
    expect(joined).toContain('விண்ணப்பதாரர் கையொப்பம்');
    expect(joined).toContain('இடது கை பெருவிரல் ரேகை');
    expect(joined).toContain('முக்கிய வரைவு அறிவிப்பு');

    // Full sensitive values must NOT appear in masked PDF text, filename, or logs
    expect(joined).not.toContain('001234567890');
    expect(joined).not.toContain('0012 3456 7890');
    expect(joined).not.toContain('9876543210');
    expect(joined).not.toContain('000987654321');
    expect(result.filename).not.toContain('001234567890');
    expect(result.filename).not.toContain('9876543210');
    expect(result.filename).not.toContain('Lakshmi');
    expect(consoleLogSpy).not.toHaveBeenCalled();
  });

  it('includes full sensitive numbers only when explicit consent option is enabled', () => {
    const result = generatePensionPdf(
      template,
      VALID_FIXTURE_BY_LANG['en-IN'],
      'en-IN',
      { saveToFile: false, includeFullSensitiveNumbers: true },
    );

    expect(result.maskedSensitiveFields).toBe(false);
    const joined = result.renderedLines.join('\n');
    expect(joined).toContain('0012 3456 7890');
    expect(joined).toContain('9876 5432 10');
    expect(joined).toContain('0009 8765 4321');
  });

  it('rejects PDF generation when any required field is missing or invalid', () => {
    const incomplete = { ...VALID_FIXTURE_BY_LANG['en-IN'] };
    delete incomplete.bank_account_number;

    expect(() =>
      generatePensionPdf(template, incomplete, 'en-IN', { saveToFile: false }),
    ).toThrow(PdfGenerationError);
  });

  it('handles multi-page document layouts cleanly with page breaks', () => {
    const longValues = {
      ...VALID_FIXTURE_BY_LANG['hi-IN'],
      full_name: 'लक्ष्मी देवी '.repeat(35).trim(),
      father_or_husband_name: 'रामानुजम '.repeat(35).trim(),
      village: 'रामपुर ग्राम पंचायत '.repeat(25).trim(),
      district: 'वाराणसी जिला उत्तर प्रदेश '.repeat(25).trim(),
    };

    const result = generatePensionPdf(template, longValues, 'hi-IN', {
      saveToFile: false,
    });
    expect(result.pageCount).toBeGreaterThanOrEqual(2);
  });

  it('supports explicit consent warning, safe error recovery without clearing data, and Print PDF in CompletionScreen', async () => {
    const onStartAnother = vi.fn();
    const onCancel = vi.fn();
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    const genSpy = vi
      .spyOn(pdfDocModule, 'generatePensionPdf')
      .mockImplementationOnce(() => {
        throw new PdfGenerationError('GENERATION_FAILED', 'Simulated failure');
      })
      .mockImplementationOnce(() => ({
        filename: PDF_DRAFT_FILENAME,
        pageCount: 1,
        embeddedFonts: ['NotoSans'],
        bytes: new Uint8Array([37, 80, 68, 70]),
        maskedSensitiveFields: false,
        renderedLines: [],
      }));

    render(
      <LanguageProvider initialLanguage="en-IN">
        <CompletionScreen
          template={template}
          values={VALID_FIXTURE_BY_LANG['en-IN']}
          onStartAnother={onStartAnother}
          onCancelApplication={onCancel}
        />
      </LanguageProvider>,
    );

    // Masked by default on preview
    expect(screen.getByText('XXXX XXXX 7890')).toBeInTheDocument();

    // First click fails -> shows error, keeps data intact, does NOT clear session
    fireEvent.click(screen.getByRole('button', { name: /Download PDF/i }));
    expect(
      await screen.findByText(/Could not generate the draft PDF/i),
    ).toBeInTheDocument();
    expect(onStartAnother).not.toHaveBeenCalled();
    expect(onCancel).not.toHaveBeenCalled();
    expect(screen.getByText('Lakshmi Devi')).toBeInTheDocument();

    // User opts in to include full sensitive numbers -> shows clear warning
    fireEvent.click(
      screen.getByRole('checkbox', {
        name: /Include full Aadhaar, mobile, and bank account numbers/i,
      }),
    );
    expect(
      screen.getByText(/Warning: Anyone who opens or prints this PDF/i),
    ).toBeInTheDocument();
    expect(screen.getByText('0012 3456 7890')).toBeInTheDocument();

    // Second click succeeds with explicit full-number option
    fireEvent.click(screen.getByRole('button', { name: /Download PDF/i }));
    await waitFor(() => {
      expect(genSpy).toHaveBeenLastCalledWith(
        template,
        VALID_FIXTURE_BY_LANG['en-IN'],
        'en-IN',
        { includeFullSensitiveNumbers: true },
      );
    });
    expect(
      await screen.findByText(/Your draft PDF has been downloaded/i),
    ).toBeInTheDocument();

    // Print PDF works after download without prematurely wiping preview
    fireEvent.click(screen.getByRole('button', { name: /Print PDF/i }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    // Explicit completion / start another clears session
    fireEvent.click(
      screen.getByRole('button', { name: /Start Another Application/i }),
    );
    expect(onStartAnother).toHaveBeenCalledTimes(1);
  });
});
