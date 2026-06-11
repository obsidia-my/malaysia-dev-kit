import type { SSMEntityType } from '../types';

export interface SuffixEntry {
  entityType: SSMEntityType;
  description: string;
}

/**
 * Maps old-format SSM suffixes to their entity type and description.
 * A missing suffix (empty string) indicates sole proprietor / enterprise.
 */
export const SUFFIX_MAP: Record<string, SuffixEntry> = {
  '': { entityType: 'ENTERPRISE', description: 'Enterprise / Sole Proprietor' },
  A: { entityType: 'ENTERPRISE', description: 'Enterprise / Sole Proprietor' },
  D: { entityType: 'ENTERPRISE', description: 'Enterprise' },
  M: { entityType: 'ENTERPRISE', description: 'Enterprise' },
  T: { entityType: 'ENTERPRISE', description: 'Enterprise' },
  V: { entityType: 'ENTERPRISE', description: 'Enterprise' },
  W: { entityType: 'SDN_BHD', description: 'Sendirian Berhad' },
  X: { entityType: 'BHD', description: 'Berhad' },
  H: { entityType: 'LLP', description: 'Syarikat Perkongsian Liabiliti Terhad (LLP)' },
  K: { entityType: 'KOPERASI', description: 'Koperasi' },
  SA: { entityType: 'PERSATUAN', description: 'Persatuan / Society' },
  MA: { entityType: 'ENTERPRISE', description: 'Enterprise (alternative registration)' },
};
