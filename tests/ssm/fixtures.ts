/** Valid old format — Sdn Bhd (suffix W) */
export const VALID_OLD_SDN_BHD = '123456-W';
/** Valid old format — Bhd (suffix X) */
export const VALID_OLD_BHD = '123456-X';
/** Valid old format — Enterprise (suffix D) */
export const VALID_OLD_ENTERPRISE = '123456-D';
/** Valid old format — LLP (suffix H) */
export const VALID_OLD_LLP = '123456-H';
/** Valid old format — no suffix (sole proprietor) */
export const VALID_OLD_NO_SUFFIX = '123456';
/** Valid new format — registered 2020 */
export const VALID_NEW_2020 = '202001234567';
/** Valid new format — registered 2017 (first year) */
export const VALID_NEW_2017 = '201701234567';
/** Old format with spaces instead of dashes */
export const OLD_WITH_SPACES = '123456 W';
/** Old format with lowercase suffix */
export const OLD_LOWERCASE = '123456-w';
/** Old format missing dash */
export const OLD_MISSING_DASH = '123456W';
/** Invalid — too short */
export const INVALID_TOO_SHORT = '123';
/** Invalid — too long (not 12-digit new format) */
export const INVALID_TOO_LONG = '1234567890123';
/** Invalid — unknown suffix */
export const INVALID_UNKNOWN_SUFFIX = '123456-Z';
/** Invalid new format — year before 2017 */
export const INVALID_NEW_YEAR_BEFORE = '201601234567';
/** Invalid new format — year in future */
export const INVALID_NEW_YEAR_FUTURE = '209901234567';
