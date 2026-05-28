import Link from "next/link";

export default function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <Link className="article-card-image" href={`/articles/${article.slug}`}>
        <img src={article.image} alt={article.title} />
      </Link>
      <div>
        <span>{article.category}</span>
        <h3>
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.excerpt}</p>
        <time dateTime={article.date}>{article.date}</time>
      </div>
    </article>
  );
}
