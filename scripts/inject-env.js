/**
 * Writes the runtime environment consumed by the browser.
 *
 * Values come from process.env so the same build works locally and on Vercel.
 * No secrets belong here: the Supabase URL and anon key are public client config.
 */
const fs = require('node:fs');
const path = require('node:path');

loadDotEnv();

const keys = [
  'NG_APP_SUPABASE_URL',
  'NG_APP_SUPABASE_ANON_KEY',
  'NG_APP_API_KEY',
  'NG_APP_SUPABASE_BUCKET',
  'NG_APP_GITHUB_URL',
  'NG_APP_LINKEDIN_URL',
  'NG_APP_CONTACT_EMAIL',
  'NG_APP_PROJECTS_URL',
  'NG_APP_RESUME_URL',
];

const env = Object.fromEntries(keys.map((key) => [key, process.env[key] ?? '']));
const target = path.join(__dirname, '..', 'src', 'environments', 'runtime-environment.js');

fs.writeFileSync(
  target,
  `window['env'] = ${JSON.stringify(env, null, 2)};\n`,
  'utf8',
);

console.log(`[inject-env] Wrote ${path.relative(process.cwd(), target)}`);

/**
 * Minimal .env reader so local development does not require an extra package.
 * Existing environment variables always win (important on Vercel).
 */
function loadDotEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) {
    return;
  }

  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match) {
      continue;
    }
    const [, key, rawValue] = match;
    if (process.env[key] !== undefined) {
      continue;
    }
    const value = rawValue.replace(/^(['"])(.*)\1$/, '$2');
    process.env[key] = value;
  }
}
