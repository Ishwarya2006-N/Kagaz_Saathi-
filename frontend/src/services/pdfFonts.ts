import type { jsPDF } from 'jspdf';
import notoSansBoldDataUrl from '../assets/fonts/NotoSans-Bold.ttf?inline';
import notoSansRegularDataUrl from '../assets/fonts/NotoSans-Regular.ttf?inline';
import notoDevanagariBoldDataUrl from '../assets/fonts/NotoSansDevanagari-Bold.ttf?inline';
import notoDevanagariRegularDataUrl from '../assets/fonts/NotoSansDevanagari-Regular.ttf?inline';
import notoKannadaBoldDataUrl from '../assets/fonts/NotoSansKannada-Bold.ttf?inline';
import notoKannadaRegularDataUrl from '../assets/fonts/NotoSansKannada-Regular.ttf?inline';
import notoTamilBoldDataUrl from '../assets/fonts/NotoSansTamil-Bold.ttf?inline';
import notoTamilRegularDataUrl from '../assets/fonts/NotoSansTamil-Regular.ttf?inline';
import type { SupportedLanguageCode } from '../types/language';

export type PdfFontFamily =
  | 'NotoSans'
  | 'NotoSansTamil'
  | 'NotoSansKannada'
  | 'NotoSansDevanagari';

interface FontAssetSpec {
  vfsName: string;
  family: PdfFontFamily;
  style: 'normal' | 'bold';
  dataUrl: string;
}

const FONT_ASSETS: FontAssetSpec[] = [
  {
    vfsName: 'NotoSans-Regular.ttf',
    family: 'NotoSans',
    style: 'normal',
    dataUrl: notoSansRegularDataUrl,
  },
  {
    vfsName: 'NotoSans-Bold.ttf',
    family: 'NotoSans',
    style: 'bold',
    dataUrl: notoSansBoldDataUrl,
  },
  {
    vfsName: 'NotoSansTamil-Regular.ttf',
    family: 'NotoSansTamil',
    style: 'normal',
    dataUrl: notoTamilRegularDataUrl,
  },
  {
    vfsName: 'NotoSansTamil-Bold.ttf',
    family: 'NotoSansTamil',
    style: 'bold',
    dataUrl: notoTamilBoldDataUrl,
  },
  {
    vfsName: 'NotoSansKannada-Regular.ttf',
    family: 'NotoSansKannada',
    style: 'normal',
    dataUrl: notoKannadaRegularDataUrl,
  },
  {
    vfsName: 'NotoSansKannada-Bold.ttf',
    family: 'NotoSansKannada',
    style: 'bold',
    dataUrl: notoKannadaBoldDataUrl,
  },
  {
    vfsName: 'NotoSansDevanagari-Regular.ttf',
    family: 'NotoSansDevanagari',
    style: 'normal',
    dataUrl: notoDevanagariRegularDataUrl,
  },
  {
    vfsName: 'NotoSansDevanagari-Bold.ttf',
    family: 'NotoSansDevanagari',
    style: 'bold',
    dataUrl: notoDevanagariBoldDataUrl,
  },
];

function extractBase64FromDataUrl(dataUrl: string): string {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) {
    return dataUrl;
  }
  return dataUrl.slice(commaIdx + 1);
}

export function registerEmbeddedUnicodeFonts(doc: jsPDF): PdfFontFamily[] {
  const registeredFamilies = new Set<PdfFontFamily>();

  for (const asset of FONT_ASSETS) {
    const base64 = extractBase64FromDataUrl(asset.dataUrl);
    if (!base64) {
      throw new Error(`Missing embedded font data for ${asset.vfsName}`);
    }
    doc.addFileToVFS(asset.vfsName, base64);
    doc.addFont(asset.vfsName, asset.family, asset.style);
    registeredFamilies.add(asset.family);
  }

  return Array.from(registeredFamilies);
}

export function getFontFamilyForLanguage(
  language: SupportedLanguageCode,
): PdfFontFamily {
  switch (language) {
    case 'ta-IN':
      return 'NotoSansTamil';
    case 'kn-IN':
      return 'NotoSansKannada';
    case 'hi-IN':
      return 'NotoSansDevanagari';
    case 'en-IN':
    default:
      return 'NotoSans';
  }
}

/**
 * Selects the embedded Unicode font matching the script present in `text`,
 * falling back to the active language font or NotoSans for pure Latin/digits.
 */
export function pickPdfFontForText(
  text: string,
  activeLanguage: SupportedLanguageCode,
): PdfFontFamily {
  if (/[\u0B80-\u0BFF]/.test(text)) {
    return 'NotoSansTamil';
  }
  if (/[\u0C80-\u0CFF]/.test(text)) {
    return 'NotoSansKannada';
  }
  if (/[\u0900-\u097F]/.test(text)) {
    return 'NotoSansDevanagari';
  }
  if (/^[\x20-\x7E\s]+$/.test(text)) {
    return 'NotoSans';
  }
  return getFontFamilyForLanguage(activeLanguage);
}
