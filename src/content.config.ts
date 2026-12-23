import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ARTS, CATEGORIES, type Category } from './consts';

const categoryKeys = Object.keys(CATEGORIES) as [Category, ...Category[]];
const urlSafeName = z
	.string()
	.regex(/^[^/\\?#%]+$/, '태그와 시리즈 이름은 주소로 쓰이므로 / \\ ? # % 를 넣을 수 없습니다');

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string().min(1),
			description: z.string().min(1),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			category: z.enum(categoryKeys),
			series: urlSafeName.optional(),
			summary: z.array(z.string()).default([]),
			tags: z.array(urlSafeName).default([]),
			cover: image().optional(),
			art: z.enum(ARTS).optional(),
			draft: z.boolean().default(false),
		}),
});

export const collections = { posts };
