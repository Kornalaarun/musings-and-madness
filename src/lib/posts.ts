// Published posts, newest first by when they were written, with a rough reading time.
import { getCollection } from 'astro:content';

export async function getPosts() {
  const isDev = import.meta.env.DEV;
  return (await getCollection('blog', ({ data }) => isDev || (!data.draft && !data.placeholder)))
    .map((p) => ({
      ...p,
      written: p.data.originalDate ?? p.data.date,
      minutes: Math.max(1, Math.round((p.body ?? '').split(/\s+/).length / 220)),
    }))
    .sort((a, b) => b.written.valueOf() - a.written.valueOf());
}

export type Post = Awaited<ReturnType<typeof getPosts>>[number];
