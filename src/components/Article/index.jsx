import { blogPosts } from '../../data';

const Article = () => {
	return (
		<>
			<main>
				{blogPosts.map((post) => (
					<ArticlePost key={post.id} post={post} />
				))}
			</main>
		</>
	);
};

const ArticlePost = ({ post }) => {
	return (
		<>
			<article>
				<span>{post.date}</span>
				<h2>{post.title}</h2>
				<img src={post.img} alt={post.imgAlt} />
				<p>{post.content}</p>
				<a href="">Continues ...</a>
			</article>
		</>
	);
};

export default Article;
