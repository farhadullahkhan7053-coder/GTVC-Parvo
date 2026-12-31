import { getSettings as readSettings } from './content.js';

// Replace the original placeholder contact number without changing other site records.
// A later administrator-supplied number remains authoritative.
export async function getSettings() {
  const settings = await readSettings();
  return {
    ...settings,
    phone: !settings.phone || settings.phone.replace(/\D/g, '') === '92966000000'
      ? '03361936986'
      : settings.phone
  };
}
