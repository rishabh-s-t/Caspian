// Checks the machine catalogue before anything is deployed.
// Fails the build (exit 1) on mistakes that would show wrong or misleading info.
import { readFileSync } from 'node:fs';

const errors = [];
const data = JSON.parse(readFileSync('public/data/catalogue.json', 'utf8'));
const html = readFileSync('public/index.html', 'utf8');

const ids = new Set();
for (const m of data.machines ?? []) {
  const at = `machine "${m.id ?? m.name ?? '?'}"`;
  if (!m.id || !/^[a-z0-9-]+$/.test(m.id)) errors.push(`${at}: id must be lowercase letters, numbers and dashes`);
  if (ids.has(m.id)) errors.push(`${at}: duplicate id`);
  ids.add(m.id);
  if (!m.name) errors.push(`${at}: missing name`);
  if (!['refurbished', 'new'].includes(m.condition)) errors.push(`${at}: condition must be "refurbished" or "new"`);
  for (const k of ['price', 'compareAt', 'sub', 'speed']) if (typeof m[k] !== 'number' || m[k] < 0) errors.push(`${at}: ${k} must be a number ≥ 0`);
  if (m.compareAt && m.price && m.compareAt <= m.price) errors.push(`${at}: compare price must be higher than the price`);
  if (m.condition === 'new' && (m.meter || m.serviced)) errors.push(`${at}: a new machine cannot have a page count or refurbishment work`);
  if (m.condition === 'new' && /refurb/i.test(m.name + ' ' + m.desc)) errors.push(`${at}: marked new but text says refurbished`);
  if (m.condition === 'refurbished' && /\bbrand[- ]new\b|sealed box/i.test(m.name + ' ' + m.desc)) errors.push(`${at}: refurbished machine described as new`);
  if (!['in', 'order', 'sold'].includes(m.stock)) errors.push(`${at}: stock must be in, order or sold`);
}
if (!data.settings?.wa || !/^\d{11,13}$/.test(String(data.settings.wa))) errors.push('settings.wa must be the WhatsApp number with country code, digits only');
// Machine data must live in the data file, not in the page
for (const m of data.machines ?? []) if (html.includes(`'${m.id}'`) || html.includes(`"${m.id}"`)) errors.push(`index.html contains machine id ${m.id}; keep machine data in catalogue.json only`);

if (errors.length) { console.error('Catalogue check failed:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Catalogue OK: ${data.machines.length} listings`);
