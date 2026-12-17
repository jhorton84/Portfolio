// The site lives at /Portfolio, so hand-written internal links need that prefix.
// url() is the home page, url('grimoire/') is the growth page.
export function url(path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}
