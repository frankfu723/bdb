import { IS_CHINA } from '@/config/site';

export const RESOURCE_AVAILABILITY = {
  papers: true,

  news: !IS_CHINA,

  videos: !IS_CHINA,
};

// ==================================================
// RESOURCE LINK FILTER
// ==================================================

export function isResourceLinkEnabled(
  href: string
): boolean {
  const path = href.split(/[?#]/)[0]
    .replace(/\/+$/, '');

  switch (path) {
    case '/resources/papers':
      return RESOURCE_AVAILABILITY.papers;

    case '/resources/news':
      return RESOURCE_AVAILABILITY.news;

    case '/resources/videos':
      return RESOURCE_AVAILABILITY.videos;

    default:
      return true;
  }
}