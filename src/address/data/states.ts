/**
 * Maps common state name variants (abbreviations, misspellings, short forms)
 * to their canonical full names.
 */
export const STATE_NORMALISATION_MAP: Record<string, string> = {
  // Wilayah Persekutuan Kuala Lumpur
  'WP KL': 'Wilayah Persekutuan Kuala Lumpur',
  'W.P. Kuala Lumpur': 'Wilayah Persekutuan Kuala Lumpur',
  'Kuala Lumpur': 'Wilayah Persekutuan Kuala Lumpur',
  KL: 'Wilayah Persekutuan Kuala Lumpur',
  // Wilayah Persekutuan Labuan
  'WP Labuan': 'Wilayah Persekutuan Labuan',
  Labuan: 'Wilayah Persekutuan Labuan',
  // Wilayah Persekutuan Putrajaya
  'WP Putrajaya': 'Wilayah Persekutuan Putrajaya',
  Putrajaya: 'Wilayah Persekutuan Putrajaya',
  // States
  Johor: 'Johor',
  'Johor Darul Takzim': 'Johor',
  Kedah: 'Kedah',
  'Kedah Darul Aman': 'Kedah',
  Kelantan: 'Kelantan',
  'Kelantan Darul Naim': 'Kelantan',
  Melaka: 'Melaka',
  Malacca: 'Melaka',
  'Negeri Sembilan': 'Negeri Sembilan',
  'N. Sembilan': 'Negeri Sembilan',
  Pahang: 'Pahang',
  'Pahang Darul Makmur': 'Pahang',
  'Pulau Pinang': 'Pulau Pinang',
  Penang: 'Pulau Pinang',
  'P. Pinang': 'Pulau Pinang',
  PNG: 'Pulau Pinang',
  Perak: 'Perak',
  'Perak Darul Ridzuan': 'Perak',
  Perlis: 'Perlis',
  'Perlis Indera Kayangan': 'Perlis',
  Selangor: 'Selangor',
  'Selangor Darul Ehsan': 'Selangor',
  SGR: 'Selangor',
  Terengganu: 'Terengganu',
  'Terengganu Darul Iman': 'Terengganu',
  Sabah: 'Sabah',
  Sarawak: 'Sarawak',
};

/** All valid canonical state names. */
export const VALID_STATES = new Set([
  'Johor',
  'Kedah',
  'Kelantan',
  'Melaka',
  'Negeri Sembilan',
  'Pahang',
  'Pulau Pinang',
  'Perak',
  'Perlis',
  'Selangor',
  'Terengganu',
  'Sabah',
  'Sarawak',
  'Wilayah Persekutuan Kuala Lumpur',
  'Wilayah Persekutuan Labuan',
  'Wilayah Persekutuan Putrajaya',
]);
