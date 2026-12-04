import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/** Every page in the built site, as URL paths ("/", "/data/binding/", …). */
export function builtPages(dir = 'dist'): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (name === 'index.html') out.push('/' + relative(dir, d).split('\\').join('/'));
    }
  };
  walk(dir);
  return out.map((p) => (p === '/' ? '/' : `${p}/`)).sort();
}
