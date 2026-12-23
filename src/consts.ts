export const SITE = {
	url: 'https://tech-blog.kimsejin.workers.dev',
	title: '기술 블로그',
	description: '백엔드 개발을 하며 배운 것을 기록합니다.',
	author: 'Kimsejin-56',
	github: 'https://github.com/Kimsejin-56',
};

export const CATEGORIES = {
	devlog: '개발기',
	troubleshooting: '문제 해결',
	concept: '개념 정리',
} as const;

export type Category = keyof typeof CATEGORIES;

export const ARTS = ['converge', 'overlap', 'trace', 'layers'] as const;

export type Art = (typeof ARTS)[number];

export const CATEGORY_ART: Record<Category, Art> = {
	devlog: 'converge',
	troubleshooting: 'trace',
	concept: 'layers',
};
