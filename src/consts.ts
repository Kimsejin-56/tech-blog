export const SITE = {
	url: 'https://example.com',
	title: '기술 블로그',
	description: '백엔드 개발을 하며 배운 것을 기록합니다.',
	github: '',
};

export const CATEGORIES = {
	devlog: '개발기',
	troubleshooting: '문제 해결',
	concept: '개념 정리',
} as const;

export type Category = keyof typeof CATEGORIES;
