import type { CollectionEntry } from 'astro:content';
import manifest from '../../public/specification/index.json';

export const docsSnapshots = [...manifest.versions].sort((left, right) => {
  const rank = (channel: string) => channel === 'stable' ? 0 : channel === 'candidate' ? 2 : 1;
  return rank(left.channel) - rank(right.channel) || right.version.localeCompare(left.version, 'en', { numeric: true });
}).map((version) => ({
  version: version.version,
  slug: version.channel === 'candidate' ? 'draft' : version.version,
  label: version.channel === 'candidate'
    ? 'Draft'
    : version.maturity === 'draft' ? `${version.version} (Archived)`
    : `Version ${version.version}${version.channel === 'stable' ? ' (Latest)' : ''}`,
}));
export const docsVersions = docsSnapshots.filter(({ version }) => {
  const entry = manifest.versions.find((entry) => entry.version === version);
  return entry?.maturity === 'stable' || entry?.channel === 'candidate';
});
export const latestDocsVersion = manifest.stable;
export type DocsSidebar = App.Locals['starlightRoute']['sidebar'];

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function docsVersionSlug(version: string) {
  return docsSnapshots.find((snapshot) => snapshot.version === version)?.slug ?? version;
}

export function docsVersionFromSlug(slug: string) {
  return docsSnapshots.find((snapshot) => snapshot.slug === slug || snapshot.version === slug)?.version;
}

export function versionFromPath(path: string) {
  if (path.replace(/\/$/, '') === '/docs/guide-relationship-to-mcp-security') return '0.9.0';
  return docsSnapshots.find(({ version, slug }) =>
    [version, slug].some((segment) =>
      path === `/docs/specification/${segment}` || path.startsWith(`/docs/specification/${segment}/`) ||
      path === `/docs/rules/${segment}` || path.startsWith(`/docs/rules/${segment}/`),
    ),
  )?.version;
}

export function docsPathForVersion(path: string, version: string) {
  const match = path.match(/^\/docs\/(specification|rules)\/([^/]+)(\/.*)?$/);
  if (!match || !docsVersionFromSlug(match[2])) return;
  return `/docs/${match[1]}/${docsVersionSlug(version)}${match[3] ?? ''}`;
}

export function docsSourcePath(path: string, version: string) {
  const slug = docsVersionSlug(version);
  return path.replace(new RegExp(`(/docs/(?:specification|rules)/)${escapeRegExp(slug)}(?=/|$)`), `$1${version}`);
}

export function buildDocsNavigation(entries: CollectionEntry<'docs'>[], version: string, pathname: string): DocsSidebar {
  const publicId = (id: string) => id.replace(
    new RegExp(`^(docs/(?:specification|rules)/)${escapeRegExp(version)}(?=/|$)`),
    `$1${docsVersionSlug(version)}`,
  );
  const link = (entry: CollectionEntry<'docs'>): DocsSidebar[number] => ({
    type: 'link',
    label: entry.data.sidebar?.label ?? entry.data.title,
    href: `/${publicId(entry.id)}/`,
    isCurrent: [publicId(entry.id), entry.id].some((id) => pathname.replace(/\/$/, '') === `/${id}`),
    badge: undefined,
    attrs: {},
  });
  const group = (label: string, pages: CollectionEntry<'docs'>[]): DocsSidebar[number] => ({
    type: 'group', label, entries: pages.map(link), collapsed: label === 'Guides', badge: undefined,
  });
  const ordered = (pages: CollectionEntry<'docs'>[]) => pages.sort((left, right) =>
    (left.data.sidebar?.order ?? 50) - (right.data.sidebar?.order ?? 50) || left.id.localeCompare(right.id),
  );
  const specPrefix = `docs/specification/${version}`;
  const specifications = ordered(entries.filter((entry) =>
    entry.id === specPrefix || (entry.id.startsWith(`${specPrefix}/`) &&
      !entry.id.includes('/guides') && !entry.id.includes('/migration-')),
  ));
  const sidebar: DocsSidebar = [];
  const shared = ['docs', 'docs/getting-started', 'docs/add-a-tool', 'docs/terminology',
    'docs/using-with-ai', 'docs/governance', 'docs/attribution', 'docs/privacy', 'docs/faq'];
  sidebar.push(group('MCP Description', shared.flatMap((id) => entries.filter((entry) => entry.id === id))));
  if (version !== '0.7.0') {
    const validationGuideId = `${specPrefix}/guides/understanding-mcp-protocol-versions`;
    const guides = ordered(entries.filter((entry) =>
      (entry.id.startsWith(`${specPrefix}/guides`) && entry.id !== validationGuideId) ||
      (entry.id.startsWith(`${specPrefix}/`) && entry.id.includes('/migration-')) ||
      (version === '0.9.0' && entry.id === 'docs/guide-relationship-to-mcp-security'),
    ));
    if (guides.length) sidebar.push(group('Guides', guides));
  }
  const rulesPrefix = `docs/rules/${version}`;
  const rules = entries.filter((entry) => entry.id === rulesPrefix || entry.id.startsWith(`${rulesPrefix}/`));
  if (rules.length) {
    const overview = rules.find((entry) => entry.id === rulesPrefix);
    const validationGuide = entries.find((entry) => entry.id === `docs/specification/${version}/guides/understanding-mcp-protocol-versions`);
    const changelog = rules.find(entry => entry.id === `${rulesPrefix}/changelog`);
    const migration = rules.find(entry => entry.id === `${rulesPrefix}/migration`);
    const revisions = rules.find((entry) => entry.id === `${rulesPrefix}/revisions`);
    const owners = ([['mcp', 'MCP'], ['json-schema', 'JSON Schema'], ['mcpdesc', 'mcpdesc']] as const).flatMap(([owner, label]) => {
      const ownerRules = rules.filter((entry) => entry.id.startsWith(`${rulesPrefix}/${owner}/`))
        .sort((left, right) => (left.data.sidebar?.label ?? left.data.title).localeCompare(right.data.sidebar?.label ?? right.data.title));
      return ownerRules.length ? [{
        type: 'group' as const, label: `${label} (${ownerRules.length})`,
        entries: ownerRules.map(link), collapsed: true, badge: undefined,
      }] : [];
    });
    sidebar.push({
      type: 'group', label: 'Validation Rules', collapsed: true, badge: undefined,
      entries: [
        ...(overview ? [link(overview)] : []),
        ...(changelog ? [link(changelog)] : []),
        ...(migration ? [link(migration)] : []),
        ...(validationGuide ? [link(validationGuide)] : []),
        ...(revisions ? [link(revisions)] : []),
        ...owners,
      ],
    });
  }
  if (specifications.length) sidebar.push(group('Specifications', specifications));
  return sidebar;
}

export function flattenDocsNavigation(sidebar: DocsSidebar): Extract<DocsSidebar[number], { type: 'link' }>[] {
  return sidebar.flatMap((entry) => entry.type === 'link' ? [entry] : flattenDocsNavigation(entry.entries));
}