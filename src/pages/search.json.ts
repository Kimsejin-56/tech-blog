import { CATEGORIES } from '../consts';
import { getVisiblePosts, postUrl } from '../lib/posts';

export async function GET() {
	const posts = await getVisiblePosts();
	return Response.json(
		posts.map((post) => {
			const { title, description, category, series, summary, tags } = post.data;
			return {
				url: postUrl(post),
				title,
				description,
				text: [title, description, CATEGORIES[category], series, ...summary, ...tags, post.body]
					.join(' ')
					.toLowerCase(),
			};
		}),
	);
}
