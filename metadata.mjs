import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { copy, domain, links, route } from './src/data/content.js'
import { projects } from './src/data/projects.js'

const shell = await readFile('dist/index.html', 'utf8')
const urls = []
const escape = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
for (const [lang, t] of Object.entries(copy)) {
  for (const project of [null, ...projects]) {
    const path = route(lang, project?.id)
    const url = domain + path
    urls.push(url)
    const title = escape(
      (project ? project.title + ' | ' : '') + 'Mouad Monkade | ' + t.role,
    )
    const description = escape(project ? project[lang].summary : t.intro)
    const image = domain + '/share-' + lang + '.jpg'
    const profile = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Mouad Monkade',
      jobTitle: t.role,
      url: domain + route(lang),
      sameAs: [links.GitHub, links.LinkedIn],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Paris',
        addressCountry: 'FR',
      },
    }
    const tags = [
      '<title>' + title + '</title>',
      '<meta name="description" content="' + description + '">',
      '<link rel="canonical" href="' + url + '">',
      ...Object.keys(copy).map(
        (l) =>
          '<link rel="alternate" hreflang="' +
          l +
          '" href="' +
          domain +
          route(l, project?.id) +
          '">',
      ),
      ...Object.entries({
        type: project ? 'article' : 'website',
        url,
        title,
        description,
        image,
        'image:alt': escape('Mouad Monkade · ' + t.role),
        locale: lang === 'fr' ? 'fr_FR' : 'en_GB',
      }).map(([k, v]) => '<meta property="og:' + k + '" content="' + v + '">'),
      ...Object.entries({
        card: 'summary_large_image',
        title,
        description,
        image,
      }).map(([k, v]) => '<meta name="twitter:' + k + '" content="' + v + '">'),
      '<script type="application/ld+json">' +
        JSON.stringify(profile) +
        '</script>',
    ].join('\n')
    await mkdir('dist' + path, { recursive: true })
    await writeFile(
      'dist' + path + 'index.html',
      (project ? shell.replace(/<link[^>]*as="image"[^>]*>/g, '') : shell)
        .replace('lang="en"', 'lang="' + lang + '"')
        .replace(/<title>.*?<\/title>/, tags),
    )
  }
}
await writeFile(
  'dist/sitemap.xml',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((url) => '<url><loc>' + url + '</loc></url>').join('') +
    '</urlset>',
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + domain + '/sitemap.xml\n',
)
