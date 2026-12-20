import { SITE } from '../content/index';

/** Builds the title and description meta tags shared by every route. */
export function pageMeta(title: string, description: string) {
  const fullTitle = title === SITE.name ? title : `${title} · ${SITE.name}`;
  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
  ];
}
