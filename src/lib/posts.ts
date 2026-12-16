import { type CollectionEntry, getCollection } from 'astro:content';
import type { Category } from '../consts';

export type Post = CollectionEntry<'posts'>;

const byOldest = (a: Post, b: Post) =>
	a.data.pubDate.valueOf() - b.data.pubDate.valueOf() || a.id.localeCompare(b.id);

export async function getVisiblePosts(): Promise<Post[]> {
	const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => byOldest(b, a));
}

export function countByTag(posts: Post[]): [tag: string, count: number][] {
	const counts = new Map<string, number>();
	for (const tag of posts.flatMap((post) => post.data.tags)) {
		counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, 'ko'));
}

export const inCategory = (posts: Post[], category: Category) =>
	posts.filter((post) => post.data.category === category);

export const seriesNames = (posts: Post[]) => [
	...new Set(posts.flatMap((post) => post.data.series ?? [])),
];

export const postsInSeries = (posts: Post[], category: Category, series: string) =>
	inCategory(posts, category)
		.filter((post) => post.data.series === series)
		.sort(byOldest);

export const postUrl = (post: Post) => `/posts/${post.id}/`;
export const tagUrl = (tag: string) => `/tags/${encodeURIComponent(tag)}/`;
export const categoryUrl = (category: Category) => `/category/${category}/`;
export const seriesUrl = (category: Category, series: string) =>
	`/category/${category}/${encodeURIComponent(series)}/`;
