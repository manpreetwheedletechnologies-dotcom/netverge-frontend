export const DEFAULT_CORPORATE_ADDRESS =
  'Unit No 823, Tower A, Spaze I Tech Park, Sector 49, Sohna Road, Gurgaon 122018';
export const DEFAULT_REGISTERED_ADDRESS =
  'Tower B22 501, Tulip Violet, Sector 69, Gurgaon 122101';

const REG_RE = /registered\s*(office)?\s*address\s*[-–—:]*\s*/i;
const CORP_RE = /(corporate|head)\s*(office)?\s*address\s*[-–—:]*\s*/i;

/**
 * Settings store the address as one text field (possibly two lines:
 * corporate + "Registered Address - ..."). Split it into the two parts.
 */
export function splitAddresses(raw?: string): { corporate: string; registered: string } {
  const text = String(raw || '').trim();
  if (!text) return { corporate: DEFAULT_CORPORATE_ADDRESS, registered: DEFAULT_REGISTERED_ADDRESS };

  let corporate = '';
  let registered = '';
  for (const line of text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    const m = line.match(REG_RE);
    if (m && m.index !== undefined) {
      const before = line.slice(0, m.index).trim().replace(/[,;|-]+$/, '').trim();
      if (before) corporate = corporate ? `${corporate}, ${before}` : before;
      registered = line.slice(m.index + m[0].length).trim();
    } else {
      corporate = corporate ? `${corporate}, ${line.replace(CORP_RE, '')}` : line.replace(CORP_RE, '');
    }
  }
  return {
    corporate: corporate || DEFAULT_CORPORATE_ADDRESS,
    registered: registered || (corporate ? '' : DEFAULT_REGISTERED_ADDRESS),
  };
}
