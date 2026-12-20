import { SITE } from '../content/index';
import { getPageInfo, ogSlug } from './pages';

const OG_LOCALE = 'nl_NL';

/** Absolute URL for a site path. */
export const absoluteUrl = (path: string): string =>
  `${SITE.productionUrl}${path === '/' ? '' : path}`;

/**
 * Meta tags for a route: title, description, canonical, Open Graph and Twitter card.
 * Title and description come from getPageInfo, the same source as the OG images.
 */
export function pageMeta(path: string) {
  const info = getPageInfo(path);
  const fullTitle = path === '/' ? SITE.name : `${info.title} · ${SITE.name}`;
  const url = absoluteUrl(path);
  const image = `${SITE.productionUrl}/og/${path === '/404' ? 'default' : ogSlug(path)}.png`;
  return [
    { title: fullTitle },
    { name: 'description', content: info.description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: info.description },
    { property: 'og:url', content: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE.name },
    { property: 'og:locale', content: OG_LOCALE },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: `${info.title} · ${SITE.name}` },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: fullTitle },
    { name: 'twitter:description', content: info.description },
    { name: 'twitter:image', content: image },
  ];
}
