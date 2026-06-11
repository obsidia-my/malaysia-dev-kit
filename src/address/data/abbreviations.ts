/**
 * Maps common Malaysian address abbreviations to their full forms.
 * Applied during address normalisation.
 */
export const ABBREVIATION_MAP: Record<string, string> = {
  Jln: 'Jalan',
  Tmn: 'Taman',
  Pst: 'Pusat',
  Kg: 'Kampung',
  Kpg: 'Kampung',
  Bdr: 'Bandar',
  Bkt: 'Bukit',
  Dgt: 'Damansara',
  PJ: 'Petaling Jaya',
  JB: 'Johor Bahru',
  KK: 'Kota Kinabalu',
};

/**
 * Abbreviations that should be expanded when the token appears as a standalone
 * area name (not as a prefix to another word).
 */
export const STANDALONE_ABBREVIATION_MAP: Record<string, string> = {
  KL: 'Kuala Lumpur',
};
