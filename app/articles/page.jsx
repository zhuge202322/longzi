import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import PageHero from "@/components/PageHero";
import { articles } from "@/lib/siteData";

export const metadata = {
  title: "Articles"
};

export default function ArticlesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Insights & Guides"
        title="Purchasing, Selection and OEM Development Guides"
        description="Practical notes for buyers and brands working with metal storage, wire structures, finishes, SKU planning and ODM/OEM development."
        image="/assets/site/home-storage-scene.jpg"
      />

      <section className="section articles-page">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Latest Articles</p>
            <h2>All Articles</h2>
          </div>
          <Link className="text-link" href="/inquiry">
            Ask for Selection Advice
          </Link>
        </div>
        <div className="article-grid">
          {articles.map((article) => (
            <ArticleCard article={article} key={article.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}
