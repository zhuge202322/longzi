import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ArticleCard from "@/components/ArticleCard";
import { articles, findArticle } from "@/lib/siteData";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main>
      <article className="article-detail">
        <div className="article-detail-hero">
          <img src={article.image} alt={article.title} />
          <div>
            <Link className="back-link" href="/articles">
              <ArrowLeft size={17} aria-hidden="true" />
              Back to Articles
            </Link>
            <p className="eyebrow">{article.category}</p>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
            <time dateTime={article.date}>{article.date}</time>
          </div>
        </div>
        <div className="article-body">
          {article.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="section">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">More Insights</p>
            <h2>Related Articles</h2>
          </div>
          <Link className="text-link" href="/articles">
            View All
          </Link>
        </div>
        <div className="article-grid">
          {related.map((item) => (
            <ArticleCard article={item} key={item.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}
