import { access, cp, readdir, readFile, writeFile } from 'node:fs/promises';
import { parse } from 'node-html-parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const manifestUrl = new URL('../../public/specification/index.json', import.meta.url);

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(fullPath);
    else yield fullPath;
  }
}

export default function draftDocsAlias() {
  return {
    name: 'draft-docs-alias',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const manifest = JSON.parse(await readFile(manifestUrl, 'utf8'));
        const candidates = manifest.versions.filter(({ channel }) => channel === 'candidate');
        if (candidates.length > 1) {
          throw new Error('Only one active candidate can use the /draft documentation URL.');
        }
        if (!candidates.length) return;

        const distPath = fileURLToPath(dir);
        const candidate = candidates[0].version;
        for (const section of ['specification', 'rules']) {
          const source = path.join(distPath, 'docs', section, candidate);
          if (!(await exists(source))) {
            if (section === 'specification') {
              throw new Error(`Candidate documentation was not built: /docs/${section}/${candidate}/`);
            }
            continue;
          }
          const target = path.join(distPath, 'docs', section, 'draft');
          if (await exists(target)) {
            throw new Error(`Cannot create /docs/${section}/draft/: the destination already exists.`);
          }
          await cp(source, target, { recursive: true });
        }

        const replacements = [
          [`/docs/specification/${candidate}`, '/docs/specification/draft'],
          [`/docs/rules/${candidate}`, '/docs/rules/draft'],
        ];
        const redirectsFile = path.join(distPath, '_redirects');
        if (await exists(redirectsFile)) {
          let redirects = await readFile(redirectsFile, 'utf8');
          for (const [from, to] of replacements) redirects = redirects.replaceAll(from, to);
          await writeFile(redirectsFile, redirects, 'utf8');
        }
        for await (const file of walk(distPath)) {
          const html = file.endsWith('.html');
          const sitemap = path.basename(file).startsWith('sitemap') && file.endsWith('.xml');
          if (!html && !sitemap) continue;
          let content = await readFile(file, 'utf8');
          if (html) {
            const root = parse(content);
            for (const element of root.querySelectorAll('*')) {
              for (const [name, value] of Object.entries(element.attributes)) {
                const rewritten = replacements.reduce(
                  (current, [from, to]) => current.replaceAll(from, to),
                  value,
                );
                if (rewritten !== value) element.setAttribute(name, rewritten);
              }
            }
            content = root.toString();
          } else {
            for (const [from, to] of replacements) content = content.replaceAll(from, to);
          }
          await writeFile(file, content, 'utf8');
        }
        logger.info(`Published active candidate documentation under /docs/specification/draft/ and /docs/rules/draft/.`);
      },
    },
  };
}
