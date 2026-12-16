import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, type Category } from './consts';

const categoryKeys = Object.keys(CATEGORIES) as [Category, ...Category[]];

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		category: z.enum(categoryKeys),
		tags: z
			.array(z.string().regex(/^[^/\\?#%]+$/, '태그는 주소로 쓰이므로 / \\ ? # % 를 넣을 수 없습니다'))
			.default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { posts };
