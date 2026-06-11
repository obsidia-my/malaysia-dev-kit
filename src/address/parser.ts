import { assertString, padLeft } from '../shared/utils';
import { expandAbbreviations, normaliseStateName } from './normaliser';
import { POSTCODE_DATA } from './data/postcodes';
import { STATE_NORMALISATION_MAP } from './data/states';
import type { AddressError, AddressParseResult, AddressWarning } from './types';

const POSTCODE_RE = /\b(\d{4,5})\b/;
const UNIT_RE = /^(No\.\s*[\w\-/]+|Lot\s+[\w\-/]+|Unit\s+[\w\-/]+|[\w\-/]+-[\w\-/]+-[\w\-/]+)/i;
const FLOOR_RE = /\b(Tingkat\s+\d+|\d+(?:st|nd|rd|th)\s+Floor|Ground\s+Floor)\b/i;
const BUILDING_RE = /\b(Menara|Tower|Plaza|Kompleks|Block)\s+[\w\s]+/i;
const BLOCK_RE = /\bBlok\s+[A-Z0-9]+\b/i;
const SECTION_RE = /\bSeksyen\s+\d+\b/i;
const STREET_RE = /\b(Jalan|Lorong|Lebuh|Persiaran|Jln|Lrg)\s+[\w\s]+/i;
const AREA_RE = /\b(Taman|Bandar|Kampung|Taman Perumahan|Bandar Baru|Tmn|Bdr|Kg)\s+[\w\s]+/i;

function extractPostcode(text: string): { postcode: string | null; padded: boolean } {
  const match = POSTCODE_RE.exec(text);
  if (match === null) return { postcode: null, padded: false };
  /* istanbul ignore next -- group 1 is required in regex */
  const raw = match[1] ?? '';
  if (raw.length === 4) return { postcode: padLeft(raw, 5), padded: true };
  return { postcode: raw, padded: false };
}

function extractStateFromText(text: string): string | null {
  const trimmed = text.trim().toLowerCase();
  // Exact match first (the line IS a state name)
  for (const candidate of Object.keys(STATE_NORMALISATION_MAP)) {
    if (trimmed === candidate.toLowerCase()) {
      /* istanbul ignore next -- key always has a value in this map */
      return STATE_NORMALISATION_MAP[candidate] ?? candidate;
    }
  }
  return null;
}

function matchFirst(text: string, re: RegExp): string | null {
  const m = re.exec(text);
  /* istanbul ignore next -- m[0] always exists when match succeeds */
  return m !== null ? (m[0] ?? null) : null;
}

/**
 * Parses a raw Malaysian address string into structured fields.
 *
 * @param input - Raw address string (single line or multi-line)
 * @returns Full structured address result. Always returns — check `isValid` and `errors`.
 *
 * @example
 * const r = parseAddress('No. 5, Jalan Ampang, Taman Ampang, 55000 Kuala Lumpur, Selangor');
 * r.unit      // 'No. 5'
 * r.street    // 'Jalan Ampang'
 * r.postcode  // '55000'
 */
export function parseAddress(input: string): AddressParseResult {
  assertString(input, 'ADDRESS');

  const raw = input;
  const errors: AddressError[] = [];
  const warnings: AddressWarning[] = [];

  // Expand abbreviations first
  const { result: expanded, warnings: abbrWarnings } = expandAbbreviations(input.trim());
  warnings.push(...abbrWarnings);

  // Normalise line separators
  const lines = expanded.split(/[,\n]/).map((l) => l.trim()).filter((l) => l.length > 0);
  const fullText = lines.join(', ');

  // Extract postcode
  const { postcode: extractedPostcode, padded } = extractPostcode(fullText);

  if (padded && extractedPostcode !== null) {
    warnings.push({
      code: 'POSTCODE_PADDED',
      message: `Postcode padded to 5 digits: "${extractedPostcode}"`,
      original: extractedPostcode.slice(1),
      corrected: extractedPostcode,
    });
  }

  if (extractedPostcode === null) {
    errors.push({ code: 'MISSING_POSTCODE', message: 'No postcode found in address.' });
  }

  // Look up postcode data
  const postcodeEntry = extractedPostcode !== null ? (POSTCODE_DATA[extractedPostcode] ?? null) : null;
  const postcodeValid = postcodeEntry !== null;

  if (extractedPostcode !== null && !postcodeValid) {
    errors.push({
      code: 'INVALID_POSTCODE',
      message: `Postcode "${extractedPostcode}" is not a recognised Malaysian postcode.`,
    });
  }

  // Extract state
  const detectedState: string | null = postcodeEntry !== null ? postcodeEntry.state : null;
  const stateCode: string | null = postcodeEntry !== null ? postcodeEntry.stateCode : null;
  let stateFromText: string | null = null;

  for (const line of lines) {
    const { result: normalisedLine, warning: stateWarn } = normaliseStateName(line.trim());
    if (stateWarn !== null) {
      warnings.push(stateWarn);
    }
    const candidate = extractStateFromText(normalisedLine);
    if (candidate !== null) {
      stateFromText = candidate;
      break;
    }
  }

  if (stateFromText === null && detectedState === null) {
    errors.push({ code: 'MISSING_STATE', message: 'No state could be detected in the address.' });
  }

  // postcodeStateMatch: true only when postcode state agrees with the text-stated state (or no text state given)
  const textStateMatchesPostcode =
    postcodeEntry !== null && stateFromText !== null
      ? postcodeEntry.state === stateFromText
      : true;

  const postcodeStateMatch =
    postcodeEntry !== null ? textStateMatchesPostcode : false;

  if (extractedPostcode !== null && postcodeEntry !== null && stateFromText !== null && !textStateMatchesPostcode) {
    errors.push({
      code: 'POSTCODE_STATE_MISMATCH',
      message: `Postcode "${extractedPostcode}" belongs to "${postcodeEntry.state}" but address states "${stateFromText}".`,
    });
  }

  // Use postcode-derived state as authoritative; fall back to text-detected state
  const effectiveState = detectedState ?? stateFromText;

  // Extract structural fields from lines
  const unit = matchFirst(fullText, UNIT_RE);
  const floor = matchFirst(fullText, FLOOR_RE);
  const building = matchFirst(fullText, BUILDING_RE);
  const block = matchFirst(fullText, BLOCK_RE);
  const street = matchFirst(fullText, STREET_RE);
  const area = matchFirst(fullText, AREA_RE);
  const section = matchFirst(fullText, SECTION_RE);

  // City comes from postcode data or is detected near the postcode
  const city = postcodeEntry !== null ? postcodeEntry.city : null;

  // Build normalised lines
  const normalisedParts: string[] = [];
  if (unit !== null) normalisedParts.push(unit);
  if (floor !== null) normalisedParts.push(floor);
  if (building !== null) normalisedParts.push(building);
  if (block !== null) normalisedParts.push(block);
  if (street !== null) normalisedParts.push(street);
  if (area !== null) normalisedParts.push(area);
  if (section !== null) normalisedParts.push(section);
  if (extractedPostcode !== null && city !== null) {
    normalisedParts.push(`${extractedPostcode} ${city}`);
  }
  if (effectiveState !== null) normalisedParts.push(effectiveState);
  normalisedParts.push('Malaysia');

  return {
    raw,
    isValid: errors.length === 0,
    unit,
    floor,
    building,
    block,
    street,
    area,
    section,
    city,
    state: effectiveState,
    stateCode,
    postcode: extractedPostcode,
    country: 'Malaysia',
    normalisedLines: normalisedParts,
    normalisedSingle: normalisedParts.join(', '),
    postcodeValid,
    postcodeStateMatch,
    errors,
    warnings,
  };
}
