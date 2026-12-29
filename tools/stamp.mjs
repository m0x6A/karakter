// Writes a fingerprint of the app's files into sw.js, so installed copies notice a new version.
import { createHash } from 'node:crypto';
import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const at = f => new URL(`../${f}`, import.meta.url);
export function stamp() {
  const html = readFileSync(at('index.html'), 'utf8'), sw = readFileSync(at('sw.js'), 'utf8');
  const h = createHash('sha256').update(html).update(sw.replace(/VERSION = '[^']*'/, ''));
  for (const [, f] of html.matchAll(/(?:src|href)="(?!https?:)([^"#]+)"/g)) h.update(f).update(readFileSync(at(f)));
  return { now: sw.match(/VERSION = '([^']*)'/)[1], want: h.digest('hex').slice(0, 12), sw };
}
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) { const { want, sw } = stamp(); writeFileSync(at('sw.js'), sw.replace(/VERSION = '[^']*'/, `VERSION = '${want}'`)); console.log(want); }
