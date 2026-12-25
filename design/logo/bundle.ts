// Created by 11Hopem
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

export const here = (file: string) => new URL(file, import.meta.url);
export const base64 = (file: string) => readFileSync(here(file)).toString('base64');
export const module = (name: string) => {
  const source = readFileSync(here(`${name}.ts`), 'utf8');
  const names = [...source.matchAll(/^export (?:const|function|class) (\w+)/gm)].map((match) => match[1]);
  const body = stripTypeScriptTypes(source).replace(/^import (\{.*\}) from '\.\/(\w+)\.ts';$/gm, 'const $1 = $2;').replace(/^export (?=const|function|class)/gm, '');
  return `const ${name} = (() => {\n${body}\nreturn { ${names.join(', ')} };\n})();`;
};
