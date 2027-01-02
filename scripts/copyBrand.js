/**
 * Created by 11Hopem
 * Copies the shared look to every product that lies next to this repository.
 */
import { copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HOME = new URL('../design/brand/', import.meta.url);
const FAMILY = new URL('../../', import.meta.url);
// The folder in every product that already holds fonts/, and its tests.
const TARGETS = {
  '11vows/assets': '11vows/tests', '11posts/assets': '11posts/tests', '11payoffs/assets': '11payoffs/tests', '11users/public': '11users/tests',
  '11takes/public': '11takes/tests', '11prompts/public': '11prompts/tests', '11doors/web': '11doors/web/tests', '11replies/web/assets': '11replies/tests',
};

const copy = (file, target) => copyFileSync(new URL(file, HOME), new URL(`${target}/${file}`, FAMILY));
for (const [look, tests] of Object.entries(TARGETS)) {
  if (!existsSync(fileURLToPath(new URL(`${look}/`, FAMILY)))) { console.warn(`skipped ${look}: no such folder`); continue; }
  copy('brand.css', look);
  copy('brand.js', look);
  copy('brand.test.js', tests);
  console.log(`copied to ${look}`);
}
// The pages of products that are not open yet live in this repository and need no script.
copyFileSync(new URL('brand.css', HOME), new URL('../upcoming/public/brand.css', import.meta.url));
copyFileSync(new URL('../design/logo/brand/signature-on-dark.svg', import.meta.url), new URL('../upcoming/public/11hopem-on-dark.svg', import.meta.url));
