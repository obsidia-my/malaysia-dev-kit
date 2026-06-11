/**
 * Complete mapping of Malaysian IC birth place codes to their descriptions.
 * Codes 01–16 are Malaysian states/federal territories.
 * Codes 60+ are foreign countries or special cases.
 */
export const BIRTH_PLACE_CODES: Record<string, string> = {
  '01': 'Johor',
  '02': 'Kedah',
  '03': 'Kelantan',
  '04': 'Melaka',
  '05': 'Negeri Sembilan',
  '06': 'Pahang',
  '07': 'Pulau Pinang',
  '08': 'Perak',
  '09': 'Perlis',
  '10': 'Selangor',
  '11': 'Terengganu',
  '12': 'Sabah',
  '13': 'Sarawak',
  '14': 'Wilayah Persekutuan Kuala Lumpur',
  '15': 'Wilayah Persekutuan Labuan',
  '16': 'Wilayah Persekutuan Putrajaya',
  '60': 'Brunei',
  '61': 'Indonesia',
  '62': 'Cambodia (Kampuchea)',
  '63': 'Laos',
  '64': 'Myanmar',
  '65': 'Philippines',
  '66': 'Singapore',
  '67': 'Thailand',
  '68': 'Vietnam',
  '71': 'Other nationalities not listed',
  '72': 'Other nationalities not listed',
  '74': 'Bangladesh',
  '75': 'Pakistan',
  '76': 'Sri Lanka',
  '77': 'India',
  '78': 'China',
  '79': 'Other nationalities not listed',
  '82': 'Nepal',
  '83': 'Other nationalities not listed',
  '84': 'Other nationalities not listed',
  '85': 'Other nationalities not listed',
  '86': 'Other nationalities not listed',
  '87': 'Other nationalities not listed',
  '88': 'Other nationalities not listed',
  '89': 'Other nationalities not listed',
  '90': 'Other nationalities not listed',
  '98': 'Born before 1900 or other special case',
  '99': 'Foreigners — country unknown',
};

/** Set of codes that represent Malaysian states/territories. */
export const MALAYSIA_CODES = new Set([
  '01', '02', '03', '04', '05', '06', '07', '08',
  '09', '10', '11', '12', '13', '14', '15', '16',
]);
