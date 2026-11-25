import { normalizeBasePath, withBasePath } from './deploy-config';
import { renderDocPageToMdx } from './mintlify-export';
import {
  DOC_GROUPS,
  KIAMAT_HINT_CATALOG,
  UNUL_BUILTIN_FUNCTIONS,
  UNUL_DOC_PAGES,
  getDocBySlug,
  type DocPage,
} from './unul-docs-data';

export const DEFAULT_SITE_URL = 'https://wisatamasalalu.kaca.blog';
export const SITE_NAME = 'UNUL — Dokumentasi Bahasa & Enki Engine';
export const SITE_SHORT_NAME = 'UNUL Docs';
export const DEFAULT_DESCRIPTION =
  'Dokumentasi resmi bahasa pemrograman UNUL & Enki Engine C: sintaksis bahasa Indonesia, Kiamat Presisi, UI OTIM/SNUL, database Imah, LinuxDNC, dan sistem berkas DUFS.';
export const UNUL_REPO_URL = 'https://github.com/wisatamasalalu/unul';
export const UNUL_DOCS_REPO_URL = 'https://github.com/tkpaduharapankitagadingan/wisatamasalaludocs';
export const OG_IMAGE_PATH = '/og-image.jpg';
export const LAST_UPDATED_ISO = '2026-11-25T00:00:00.000Z';

export const CORE_KEYWORDS: string[] = [
  'UNUL',
  'Bahasa Pemrograman UNUL',
  'Bahasa Pemrograman Indonesia',
  'Unified Native Universal Language',
  'Enki Engine',
  'LinuxDNC',
  'DESI UI',
  'DUFS',
  'QFS',
  'LELA',
  'OTIM',
  'SNUL',
  'Database Imah',
  'Kiamat Presisi',
  'wisatamasalalu',
];

function isValidHttpUrl(candidate: string): URL | null {
  const trimmed = candidate.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function resolveSiteUrl(env: Record<string, string | undefined> = process.env): string {
  const candidates = [env.NEXT_PUBLIC_SITE_URL, env.SITE_URL, env.APP_URL];
  const isProd = env.NODE_ENV === 'production';

  for (const raw of candidates) {
    if (!raw) continue;
    const parsed = isValidHttpUrl(raw);
    if (!parsed) continue;
    if (
      isProd &&
      (parsed.hostname === 'localhost' ||
        parsed.hostname === '127.0.0.1' ||
        parsed.hostname === '0.0.0.0')
    ) {
      continue;
    }
    return parsed.origin + normalizeBasePath(parsed.pathname);
  }

  return DEFAULT_SITE_URL;
}

export function absoluteUrl(
  path: string,
  env: Record<string, string | undefined> = process.env
): string {
  const base = resolveSiteUrl(env);
  const fullPath = withBasePath(path, env.NEXT_PUBLIC_BASE_PATH);
  if (fullPath === '/') {
    return base;
  }
  return `${base}${fullPath}`;
}

function resolveBaseOrEnvUrl(
  baseUrl?: string,
  env: Record<string, string | undefined> = process.env
): string {
  if (baseUrl) {
    const parsed = isValidHttpUrl(baseUrl);
    if (parsed) {
      return parsed.origin + normalizeBasePath(parsed.pathname);
    }
  }
  return resolveSiteUrl(env);
}

function buildAbsoluteFromBase(base: string, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return base;
  return `${base}${clean}`;
}

export function buildWebsiteJsonLd(baseUrl?: string): Record<string, unknown> {
  const base = resolveBaseOrEnvUrl(baseUrl);
  const ogImage = buildAbsoluteFromBase(base, OG_IMAGE_PATH);
  const logoUrl = buildAbsoluteFromBase(base, '/icon-512.png');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: 'Enki_Studio (wisatamasalalu)',
        url: base,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
        sameAs: [UNUL_REPO_URL, UNUL_DOCS_REPO_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        name: SITE_NAME,
        alternateName: [SITE_SHORT_NAME, 'UNUL Documentation Portal', 'Dokumentasi UNUL'],
        description: DEFAULT_DESCRIPTION,
        url: base,
        inLanguage: 'id-ID',
        publisher: { '@id': `${base}/#organization` },
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${base}/#software`,
        name: 'UNUL (Unified Native Universal Language) & Enki Engine',
        description: DEFAULT_DESCRIPTION,
        programmingLanguage: ['UNUL', 'C'],
        runtimePlatform: 'Linux, LinuxDNC, POSIX',
        codeRepository: UNUL_REPO_URL,
        url: base,
        image: ogImage,
        author: { '@id': `${base}/#organization` },
      },
    ],
  };
}

export function buildDocArticleJsonLd(
  page: DocPage,
  baseUrl?: string
): Record<string, unknown> {
  const base = resolveBaseOrEnvUrl(baseUrl);
  const docUrl = buildAbsoluteFromBase(base, `/docs/${page.slug}`);
  const docsRootUrl = buildAbsoluteFromBase(base, '/docs/pendahuluan');
  const ogImage = buildAbsoluteFromBase(base, OG_IMAGE_PATH);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${docUrl}#article`,
        headline: page.title,
        description: page.description,
        articleSection: page.group,
        keywords: [...page.keywords, 'UNUL', 'Enki Engine'].join(', '),
        inLanguage: 'id-ID',
        timeRequired: `PT${page.readingMinutes}M`,
        dateModified: LAST_UPDATED_ISO,
        url: docUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': docUrl,
        },
        image: ogImage,
        author: {
          '@type': 'Organization',
          name: 'wisatamasalalu',
          url: UNUL_REPO_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Enki_Studio (wisatamasalalu)',
          url: base,
          logo: {
            '@type': 'ImageObject',
            url: buildAbsoluteFromBase(base, '/icon-512.png'),
          },
        },
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: base,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: base,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Dokumentasi',
            item: docsRootUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.title,
            item: docUrl,
          },
        ],
      },
    ],
  };
}

export function buildWebAppJsonLd(
  opts: {
    name: string;
    description: string;
    path: string;
    category?: string;
  },
  baseUrl?: string
): Record<string, unknown> {
  const base = resolveBaseOrEnvUrl(baseUrl);
  const appUrl = buildAbsoluteFromBase(base, opts.path);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${appUrl}#webapp`,
        name: opts.name,
        description: opts.description,
        url: appUrl,
        applicationCategory: opts.category ?? 'DeveloperApplication',
        operatingSystem: 'Any',
        inLanguage: 'id-ID',
        image: buildAbsoluteFromBase(base, OG_IMAGE_PATH),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IDR',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Enki_Studio (wisatamasalalu)',
          url: base,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: base,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: opts.name,
            item: appUrl,
          },
        ],
      },
    ],
  };
}

export function buildLlmsTxt(baseUrl?: string): string {
  const base = resolveBaseOrEnvUrl(baseUrl);
  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `- URL Portal Utama: ${base}`,
    `- Repositori Bahasa C UNUL: ${UNUL_REPO_URL}`,
    `- Korpus Dokumentasi Lengkap (Markdown): ${buildAbsoluteFromBase(base, '/llms-full.txt')}`,
    `- Sitemap XML: ${buildAbsoluteFromBase(base, '/sitemap.xml')}`,
    '',
  ];

  for (const group of DOC_GROUPS) {
    lines.push(`## ${group.title}`);
    lines.push('');
    for (const slug of group.slugs) {
      const page = getDocBySlug(slug);
      if (!page) continue;
      lines.push(
        `- [${page.title}](${buildAbsoluteFromBase(base, `/docs/${page.slug}`)}): ${page.description}`
      );
    }
    lines.push('');
  }

  lines.push('## Perkakas Interaktif');
  lines.push('');
  lines.push(
    `- [Kiamat Lab: Sandbox Interaktif UNUL](${buildAbsoluteFromBase(base, '/playground')}): Simulator browser untuk menguji sintaksis UNUL, Kiamat Presisi, dan log unul.diary.`
  );
  lines.push(
    `- [Studio Aset & Rasio Aspek](${buildAbsoluteFromBase(base, '/studio')}): Generator banner SVG & ilustrasi teknis 8 rasio aspek.`
  );
  lines.push('');

  return lines.join('\n');
}

export function buildLlmsFullTxt(baseUrl?: string): string {
  const base = resolveBaseOrEnvUrl(baseUrl);
  const sections: string[] = [
    `# ${SITE_NAME} — Korpus Lengkap`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `Sumber Publikasi: ${base}`,
    `Kode Sumber Mesin C: ${UNUL_REPO_URL}`,
    '',
    '---',
    '',
  ];

  for (const page of UNUL_DOC_PAGES) {
    sections.push(`<!-- URL: ${buildAbsoluteFromBase(base, `/docs/${page.slug}`)} -->`);
    sections.push(renderDocPageToMdx(page));
    sections.push('');
  }

  sections.push('---');
  sections.push('');
  sections.push(`## Referensi Lengkap ${UNUL_BUILTIN_FUNCTIONS.length} Fungsi Bawaan UNUL`);
  sections.push('');
  sections.push('| Fungsi | Kategori | Tanda Tangan | Deskripsi | Berkas C |');
  sections.push('| :--- | :--- | :--- | :--- | :--- |');
  for (const fn of UNUL_BUILTIN_FUNCTIONS) {
    const cleanDesc = fn.description.replace(/\|/g, '\\|').replace(/\n/g, ' ');
    sections.push(
      `| \`${fn.name}\` | ${fn.category} | \`${fn.signature}\` | ${cleanDesc} | \`${fn.sourceFile}\` |`
    );
  }
  sections.push('');

  sections.push(`## Katalog ${KIAMAT_HINT_CATALOG.length} Diagnostik Kiamat Presisi`);
  sections.push('');
  for (const item of KIAMAT_HINT_CATALOG) {
    sections.push(`### ${item.code}: ${item.title}`);
    sections.push(`- Asal C: \`${item.origin}\``);
    sections.push(`- Pesan Kompiler: \`${item.compilerMessage}\``);
    sections.push(`- Panduan Cerdas: ${item.smartHint}`);
    sections.push('');
  }

  return sections.join('\n');
}
