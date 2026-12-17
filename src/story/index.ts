/** Story-mode case pages (five beats). Cases listed here get the story at /work/<slug>/ and keep the full case at /work/<slug>/deep/. */
const toMap = (files: Record<string, string>) => Object.fromEntries(
  Object.entries(files).map(([p, html]) => [p.split('/').pop()!.replace('.html', ''), html]),
);
const files = import.meta.glob('./*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const filesEs = import.meta.glob('./es/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
export const STORIES: Record<string, string> = toMap(files);
/** Spanish stories. A case without one keeps the full case at /es/work/<slug>/. */
export const STORIES_ES: Record<string, string> = toMap(filesEs);
