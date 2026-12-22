const SUFFIX = ' | Cofreth Malaysia'; // added by the title template in app/layout.tsx
const MAX_TITLE = 60;

/** Leaves the site-name suffix off titles that would be cut short in search results. */
export function articleTitle(title: string) {
  return title.length + SUFFIX.length <= MAX_TITLE ? title : { absolute: title };
}
