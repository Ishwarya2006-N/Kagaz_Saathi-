import { jsPDF } from 'jspdf';
import { formatValueForDisplay } from '../engine/conversationEngine';
import {
  isMaskProtectedField,
  maskSensitiveValue,
  validateAllPensionFields,
  type BankAccountValidationRule,
} from '../engine/validation';
import { CIVIC_COLORS } from '../theme/tokens';
import type { FormTemplate } from '../types/form';
import type { SupportedLanguageCode } from '../types/language';
import type { PensionFormValues } from '../types/flow';
import {
  pickPdfFontForText,
  registerEmbeddedUnicodeFonts,
  type PdfFontFamily,
} from './pdfFonts';
import { PDF_LOCALIZATION } from './pdfLocalization';

export const PDF_DRAFT_FILENAME = 'SwarSathi-Old-Age-Pension-Draft.pdf';

export class PdfGenerationError extends Error {
  readonly code: 'VALIDATION_FAILED' | 'GENERATION_FAILED';

  constructor(
    code: 'VALIDATION_FAILED' | 'GENERATION_FAILED',
    message: string,
  ) {
    super(message);
    this.name = 'PdfGenerationError';
    this.code = code;
  }
}

export interface GeneratePensionPdfOptions {
  includeFullSensitiveNumbers?: boolean;
  generatedDate?: Date;
  bankAccountRule?: BankAccountValidationRule;
  saveToFile?: boolean;
}

export interface GeneratedPensionPdfResult {
  filename: string;
  pageCount: number;
  embeddedFonts: PdfFontFamily[];
  bytes: Uint8Array;
  maskedSensitiveFields: boolean;
  renderedLines: string[];
}

const PAGE_WIDTH_MM = 210;
const PAGE_HEIGHT_MM = 297;
const MARGIN_X = 16;
const CONTENT_WIDTH = PAGE_WIDTH_MM - MARGIN_X * 2;
const TOP_CONTINUATION_Y = 24;
const FOOTER_SAFE_Y = 272;

function drawSpeechWaveMark(doc: jsPDF, x: number, y: number): void {
  doc.setDrawColor(CIVIC_COLORS.marigold);
  doc.setLineWidth(0.7);
  doc.roundedRect(x, y, 12, 12, 2, 2, 'S');

  const bars = [
    { dx: 2.5, h: 3.5, color: CIVIC_COLORS.white },
    { dx: 4.3, h: 6.2, color: CIVIC_COLORS.white },
    { dx: 6.1, h: 8.2, color: CIVIC_COLORS.marigold },
    { dx: 7.9, h: 6.0, color: CIVIC_COLORS.white },
    { dx: 9.7, h: 3.5, color: CIVIC_COLORS.white },
  ];

  for (const bar of bars) {
    doc.setFillColor(bar.color);
    const barY = y + (12 - bar.h) / 2;
    doc.rect(x + bar.dx - 0.4, barY, 0.9, bar.h, 'F');
  }
}

function setStyledFont(
  doc: jsPDF,
  text: string,
  language: SupportedLanguageCode,
  style: 'normal' | 'bold',
  sizePt: number,
  colorHex: string,
): void {
  const family = pickPdfFontForText(text, language);
  doc.setFont(family, style);
  doc.setFontSize(sizePt);
  doc.setTextColor(colorHex);
}

function drawDocumentHeader(
  doc: jsPDF,
  language: SupportedLanguageCode,
  generatedDateStr: string,
  isFirstPage: boolean,
): number {
  const loc = PDF_LOCALIZATION[language];

  if (!isFirstPage) {
    doc.setFillColor(CIVIC_COLORS.deepNavy);
    doc.rect(0, 0, PAGE_WIDTH_MM, 14, 'F');
    doc.setFillColor(CIVIC_COLORS.marigold);
    doc.rect(0, 14, PAGE_WIDTH_MM, 1, 'F');

    setStyledFont(doc, 'SwarSathi', language, 'bold', 11, CIVIC_COLORS.white);
    doc.text('SwarSathi', MARGIN_X, 9.2);

    setStyledFont(doc, loc.draftBadge, language, 'normal', 9.5, CIVIC_COLORS.warmPaper);
    doc.text(loc.draftBadge, PAGE_WIDTH_MM - MARGIN_X, 9.2, { align: 'right' });
    return TOP_CONTINUATION_Y;
  }

  doc.setFillColor(CIVIC_COLORS.deepNavy);
  doc.rect(0, 0, PAGE_WIDTH_MM, 34, 'F');
  doc.setFillColor(CIVIC_COLORS.marigold);
  doc.rect(0, 34, PAGE_WIDTH_MM, 1.5, 'F');

  drawSpeechWaveMark(doc, MARGIN_X, 11);

  setStyledFont(doc, 'SwarSathi', language, 'bold', 18, CIVIC_COLORS.white);
  doc.text('SwarSathi', MARGIN_X + 16, 16.5);

  setStyledFont(
    doc,
    'Your Voice. Your Rights. Your Services.',
    language,
    'normal',
    9.5,
    CIVIC_COLORS.warmPaper,
  );
  doc.text('Your Voice. Your Rights. Your Services.', MARGIN_X + 16, 23);

  setStyledFont(
    doc,
    loc.languageDisplayName,
    language,
    'bold',
    9.5,
    CIVIC_COLORS.white,
  );
  doc.text(
    `${loc.languageMetaLabel}: ${loc.languageDisplayName}`,
    PAGE_WIDTH_MM - MARGIN_X,
    16,
    { align: 'right' },
  );

  setStyledFont(
    doc,
    `${loc.generatedDateMetaLabel}: ${generatedDateStr}`,
    language,
    'normal',
    9.5,
    CIVIC_COLORS.warmPaper,
  );
  doc.text(
    `${loc.generatedDateMetaLabel}: ${generatedDateStr}`,
    PAGE_WIDTH_MM - MARGIN_X,
    23,
    { align: 'right' },
  );

  return 42;
}

function ensureSpace(
  doc: jsPDF,
  currentY: number,
  neededHeightMm: number,
  language: SupportedLanguageCode,
  generatedDateStr: string,
): number {
  if (currentY + neededHeightMm <= FOOTER_SAFE_Y) {
    return currentY;
  }
  doc.addPage();
  return drawDocumentHeader(doc, language, generatedDateStr, false);
}

function drawPageFooters(
  doc: jsPDF,
  language: SupportedLanguageCode,
): void {
  const loc = PDF_LOCALIZATION[language];
  const totalPages = doc.getNumberOfPages();

  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);
    doc.setDrawColor(CIVIC_COLORS.deepNavy);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_X, PAGE_HEIGHT_MM - 18, PAGE_WIDTH_MM - MARGIN_X, PAGE_HEIGHT_MM - 18);

    setStyledFont(doc, loc.privacyFooter, language, 'normal', 8.5, CIVIC_COLORS.mutedGrey);
    const footerLines = doc.splitTextToSize(loc.privacyFooter, CONTENT_WIDTH - 28) as string[];
    doc.text(footerLines, MARGIN_X, PAGE_HEIGHT_MM - 13);

    const pageText = loc.pageLabel
      .replace('{page}', String(page))
      .replace('{total}', String(totalPages));
    setStyledFont(doc, pageText, language, 'bold', 8.5, CIVIC_COLORS.deepNavy);
    doc.text(pageText, PAGE_WIDTH_MM - MARGIN_X, PAGE_HEIGHT_MM - 13, {
      align: 'right',
    });
  }
}

export function generateApplicationDraftPdf(
  template: FormTemplate,
  values: PensionFormValues,
  language: SupportedLanguageCode,
  options: GeneratePensionPdfOptions = {},
): GeneratedPensionPdfResult {
  const resolvedFilename = template.pdfFilename ?? PDF_DRAFT_FILENAME;
  const sortedFields = [...template.fields].sort((a, b) => a.order - b.order);
  const validation = validateAllPensionFields(sortedFields, values, {
    bankAccountRule: options.bankAccountRule,
  });

  if (!validation.isValid) {
    throw new PdfGenerationError(
      'VALIDATION_FAILED',
      'Cannot generate PDF until all required application fields are valid.',
    );
  }

  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const renderedLines: string[] = [];
    const writeText = (
      text: string | string[],
      x: number,
      y: number,
      textOptions?: { align?: 'left' | 'center' | 'right' },
    ) => {
      if (Array.isArray(text)) {
        renderedLines.push(...text);
      } else {
        renderedLines.push(text);
      }
      doc.text(text, x, y, textOptions);
    };

    const embeddedFonts = registerEmbeddedUnicodeFonts(doc);
    const loc = PDF_LOCALIZATION[language];
    const generatedDate = options.generatedDate ?? new Date();
    const generatedDateStr = generatedDate.toISOString().slice(0, 10);
    const includeFull = Boolean(options.includeFullSensitiveNumbers);

    let yPos = drawDocumentHeader(doc, language, generatedDateStr, true);

    // Application Title & Draft Badge
    const titleText = template.title[language];
    setStyledFont(doc, titleText, language, 'bold', 15, CIVIC_COLORS.deepNavy);
    const titleLines = doc.splitTextToSize(titleText, CONTENT_WIDTH) as string[];
    writeText(titleLines, MARGIN_X, yPos);
    yPos += titleLines.length * 6.2 + 1.5;

    const privacyNote = includeFull ? loc.sensitiveFullNote : loc.sensitiveMaskNote;
    setStyledFont(doc, privacyNote, language, 'normal', 9, CIVIC_COLORS.charcoal);
    const noteLines = doc.splitTextToSize(privacyNote, CONTENT_WIDTH) as string[];
    writeText(noteLines, MARGIN_X, yPos);
    yPos += noteLines.length * 4.5 + 4;

    // 9 Confirmed Fields Table
    const labelColWidth = 68;
    const valueColX = MARGIN_X + labelColWidth + 4;
    const valueColWidth = CONTENT_WIDTH - labelColWidth - 4;

    for (let idx = 0; idx < sortedFields.length; idx += 1) {
      const field = sortedFields[idx];
      const labelText = `${field.order}. ${field.labels[language]}`;
      const rawVal = values[field.id]?.trim() ?? '';
      const displayValue = rawVal
        ? isMaskProtectedField(field.id, field) && !includeFull
          ? maskSensitiveValue(field.id, rawVal)
          : formatValueForDisplay(field, rawVal)
        : field.required
          ? ''
          : loc.optionalBlankLabel;

      setStyledFont(doc, labelText, language, 'bold', 9.5, CIVIC_COLORS.deepNavy);
      const labelLines = doc.splitTextToSize(labelText, labelColWidth) as string[];

      setStyledFont(doc, displayValue, language, 'normal', 10.5, CIVIC_COLORS.charcoal);
      const valueLines = doc.splitTextToSize(displayValue, valueColWidth) as string[];

      const lineCount = Math.max(labelLines.length, valueLines.length);
      const rowHeight = Math.max(9.5, lineCount * 5.0 + 4.2);

      yPos = ensureSpace(doc, yPos, rowHeight + 2, language, generatedDateStr);

      if (idx % 2 === 0) {
        doc.setFillColor(CIVIC_COLORS.warmPaper);
        doc.rect(MARGIN_X, yPos - 3.5, CONTENT_WIDTH, rowHeight, 'F');
      }

      doc.setDrawColor('#D8D4CA');
      doc.setLineWidth(0.25);
      doc.line(MARGIN_X, yPos - 3.5, PAGE_WIDTH_MM - MARGIN_X, yPos - 3.5);

      setStyledFont(doc, labelText, language, 'bold', 9.5, CIVIC_COLORS.deepNavy);
      writeText(labelLines, MARGIN_X + 2, yPos + 1.2);

      setStyledFont(doc, displayValue, language, 'normal', 10.5, CIVIC_COLORS.charcoal);
      writeText(valueLines, valueColX, yPos + 1.2);

      yPos += rowHeight;
    }

    doc.setDrawColor(CIVIC_COLORS.deepNavy);
    doc.setLineWidth(0.35);
    doc.line(MARGIN_X, yPos - 3.5, PAGE_WIDTH_MM - MARGIN_X, yPos - 3.5);
    yPos += 3;

    // Document Checklist (when attached to the form template)
    if (template.documentChecklist && template.documentChecklist.length > 0) {
      const checklistItems = template.documentChecklist.map((item) => {
        const text = `• ${item[language]}`;
        setStyledFont(doc, text, language, 'normal', 9, CIVIC_COLORS.charcoal);
        return doc.splitTextToSize(text, CONTENT_WIDTH - 8) as string[];
      });
      const checklistLines = checklistItems.reduce(
        (sum, lines) => sum + lines.length,
        0,
      );
      const checklistHeight = checklistLines * 4.2 + 11;
      yPos = ensureSpace(
        doc,
        yPos,
        checklistHeight + 3,
        language,
        generatedDateStr,
      );

      doc.setFillColor(CIVIC_COLORS.warmPaper);
      doc.setDrawColor('#D8D4CA');
      doc.setLineWidth(0.3);
      doc.roundedRect(MARGIN_X, yPos, CONTENT_WIDTH, checklistHeight, 2, 2, 'FD');

      setStyledFont(
        doc,
        loc.documentChecklistHeading,
        language,
        'bold',
        10,
        CIVIC_COLORS.deepNavy,
      );
      writeText(loc.documentChecklistHeading, MARGIN_X + 4, yPos + 5.5);

      let chkY = yPos + 10.5;
      for (let i = 0; i < template.documentChecklist.length; i += 1) {
        const lines = checklistItems[i];
        const rawText = `• ${template.documentChecklist[i][language]}`;
        setStyledFont(
          doc,
          rawText,
          language,
          'normal',
          9,
          CIVIC_COLORS.charcoal,
        );
        writeText(lines, MARGIN_X + 4, chkY);
        chkY += lines.length * 4.2;
      }
      yPos += checklistHeight + 4;
    }

    // Applicant Declaration
    const declarationText =
      template.declarationText?.[language] ?? loc.declarationBody;
    setStyledFont(
      doc,
      declarationText,
      language,
      'normal',
      9.5,
      CIVIC_COLORS.charcoal,
    );
    const declLines = doc.splitTextToSize(declarationText, CONTENT_WIDTH - 6) as string[];
    const declHeight = declLines.length * 4.6 + 12.5;

    yPos = ensureSpace(doc, yPos, declHeight, language, generatedDateStr);

    doc.setFillColor(CIVIC_COLORS.warmPaper);
    doc.setDrawColor(CIVIC_COLORS.deepNavy);
    doc.setLineWidth(0.3);
    doc.roundedRect(MARGIN_X, yPos, CONTENT_WIDTH, declHeight, 2, 2, 'FD');

    setStyledFont(
      doc,
      loc.declarationHeading,
      language,
      'bold',
      10.5,
      CIVIC_COLORS.deepNavy,
    );
    writeText(loc.declarationHeading, MARGIN_X + 4, yPos + 6);

    setStyledFont(
      doc,
      declarationText,
      language,
      'normal',
      9.5,
      CIVIC_COLORS.charcoal,
    );
    writeText(declLines, MARGIN_X + 4, yPos + 11.5);
    yPos += declHeight + 5;

    // Applicant Signature & Thumb Impression Space
    const signBoxHeight = 20;
    yPos = ensureSpace(doc, yPos, signBoxHeight + 8, language, generatedDateStr);

    const boxGap = 6;
    const halfWidth = (CONTENT_WIDTH - boxGap) / 2;

    doc.setDrawColor(CIVIC_COLORS.charcoal);
    doc.setLineWidth(0.35);
    doc.rect(MARGIN_X, yPos, halfWidth, signBoxHeight);
    doc.rect(MARGIN_X + halfWidth + boxGap, yPos, halfWidth, signBoxHeight);

    setStyledFont(
      doc,
      loc.signatureLabel,
      language,
      'bold',
      9,
      CIVIC_COLORS.deepNavy,
    );
    writeText(loc.signatureLabel, MARGIN_X + 4, yPos + signBoxHeight - 3);

    setStyledFont(
      doc,
      loc.thumbImpressionLabel,
      language,
      'bold',
      9,
      CIVIC_COLORS.deepNavy,
    );
    writeText(
      loc.thumbImpressionLabel,
      MARGIN_X + halfWidth + boxGap + 4,
      yPos + signBoxHeight - 3,
    );

    yPos += signBoxHeight + 5;
    setStyledFont(
      doc,
      `${loc.dateFieldLabel}: ______________________`,
      language,
      'normal',
      9.5,
      CIVIC_COLORS.charcoal,
    );
    writeText(`${loc.dateFieldLabel}: ______________________`, MARGIN_X, yPos);
    yPos += 5;

    // Draft Disclaimer Block
    const disclaimerWrapped = loc.disclaimerPoints.map((pt) => {
      setStyledFont(doc, pt, language, 'normal', 9, CIVIC_COLORS.charcoal);
      return doc.splitTextToSize(`• ${pt}`, CONTENT_WIDTH - 8) as string[];
    });
    const totalDisclaimerLines = disclaimerWrapped.reduce(
      (sum, lines) => sum + lines.length,
      0,
    );
    const disclaimerBoxHeight = totalDisclaimerLines * 4.3 + 12;

    yPos = ensureSpace(
      doc,
      yPos,
      disclaimerBoxHeight + 2,
      language,
      generatedDateStr,
    );

    doc.setDrawColor(CIVIC_COLORS.marigold);
    doc.setLineWidth(0.6);
    doc.setFillColor(CIVIC_COLORS.white);
    doc.roundedRect(MARGIN_X, yPos, CONTENT_WIDTH, disclaimerBoxHeight, 2, 2, 'FD');

    setStyledFont(
      doc,
      loc.disclaimerHeading,
      language,
      'bold',
      10,
      CIVIC_COLORS.deepNavy,
    );
    writeText(loc.disclaimerHeading, MARGIN_X + 4, yPos + 6);

    let discY = yPos + 11;
    for (let i = 0; i < loc.disclaimerPoints.length; i += 1) {
      const lines = disclaimerWrapped[i];
      setStyledFont(
        doc,
        loc.disclaimerPoints[i],
        language,
        'normal',
        9,
        CIVIC_COLORS.charcoal,
      );
      writeText(lines, MARGIN_X + 4, discY);
      discY += lines.length * 4.3;
    }
    yPos += disclaimerBoxHeight + 5;

    if (template.officialSourceReference) {
      const refLine = `${loc.sourceReferenceLabel}: ${template.officialSourceReference.authorityName} — ${template.officialSourceReference.sourceUrl}`;
      setStyledFont(doc, refLine, language, 'normal', 8.5, CIVIC_COLORS.deepNavy);
      const refWrapped = doc.splitTextToSize(refLine, CONTENT_WIDTH) as string[];
      yPos = ensureSpace(
        doc,
        yPos,
        refWrapped.length * 4 + 2,
        language,
        generatedDateStr,
      );
      setStyledFont(doc, refLine, language, 'normal', 8.5, CIVIC_COLORS.deepNavy);
      writeText(refWrapped, MARGIN_X, yPos);
      yPos += refWrapped.length * 4 + 2;
    }

    drawPageFooters(doc, language);

    if (options.saveToFile !== false) {
      doc.save(resolvedFilename);
    }

    const buffer = doc.output('arraybuffer');
    return {
      filename: resolvedFilename,
      pageCount: doc.getNumberOfPages(),
      embeddedFonts,
      bytes: new Uint8Array(buffer),
      maskedSensitiveFields: !includeFull,
      renderedLines,
    };
  } catch (error) {
    if (error instanceof PdfGenerationError) {
      throw error;
    }
    throw new PdfGenerationError(
      'GENERATION_FAILED',
      'Unable to generate the draft PDF safely.',
    );
  }
}

export const generatePensionPdf = generateApplicationDraftPdf;
