import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getVisiblePosts(): Promise<Post[]> {
	const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function countByTag(posts: Post[]): [tag: string, count: number][] {
	const counts = new Map<string, number>();
	for (const tag of posts.flatMap((post) => post.data.tags)) {
		counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, 'ko'));
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;
export const tagUrl = (tag: string) => `/tags/${encodeURIComponent(tag)}/`;
export const categoryUrl = (category: string) => `/category/${category}/`;
