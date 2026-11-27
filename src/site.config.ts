export const SITE = {
  title: 'Musings and Madness',
  description:
    'Personal writing by Arun - technical articles, personal musings, book distillations, and essays.',
  author: 'Arun',
  /** One line under the name on the home page. */
  byline: 'Learning, building and telling stories.',
  /** A few lines on who I am, under the byline on the home page. */
  bio: "Hi, I'm Arun. I'm a tech optimist. I enjoy building things and reading. These days I'm learning how AI works from first principles, and learning to tell stories on screen.",
  /** Optional small image or GIF above the name, a path under public/ (e.g. 'me.gif'). Empty = none. */
  avatar: '',
  url: 'https://kornalaarun.github.io/musings-and-madness',
  futureUrl: 'https://musingsandmadness.me',
} as const;

/** BASE_URL normalised to always end with '/' */
export const BASE: string = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function resolveUrl(path: string): string {
  const clean = path.replace(/^\//, '');
  return clean ? `${BASE}${clean}` : BASE;
}
