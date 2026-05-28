import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Mail } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { company, findProduct, products } from "@/lib/siteData";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return {};
  return {
    title: `${product.sku} ${product.name}`,
    description: `${product.sku} ${product.name}, ${product.lineName}, size ${product.size}, weight ${product.weight}.`
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((item) => item.lineSlug === product.lineSlug && item.slug !== product.slug)
    .slice(0, 4);

  return (
    <main>
      <section className="detail-hero">
        <div className="detail-hero-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-hero-copy">
          <Link className="back-link" href="/products">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Products
          </Link>
          <p className="eyebrow">{product.lineEnglish}</p>
          <h1>
            {product.sku}
            <span>{product.name}</span>
          </h1>
          <p>
            This representative model from the {product.lineName} can be customized by size, color,
            finish, packaging and target application.
          </p>
          <div className="spec-grid">
            <div>
              <span>Size</span>
              <strong>{product.size}</strong>
            </div>
            <div>
              <span>Weight</span>
              <strong>{product.weight}</strong>
            </div>
            <div>
              <span>Series</span>
              <strong>{product.lineName}</strong>
            </div>
          </div>
          <div className="hero-actions">
            <Link className="button primary" href={`/inquiry?product=${product.sku}`}>
              <Mail size={17} aria-hidden="true" />
              Inquire This Product
            </Link>
            <a className="button dark" href={company.catalogUrl} target="_blank" rel="noopener">
              <Download size={17} aria-hidden="true" />
              Download Catalog
            </a>
          </div>
        </div>
      </section>

      <section className="section product-story">
        <div className="story-image">
          <img src={product.heroImage} alt={`${product.lineName} catalog page`} />
        </div>
        <div className="story-copy">
          <p className="eyebrow">Customization Notes</p>
          <h2>Suitable Purchasing Scenarios</h2>
          <p>
            This model can be used as a catalog item or as a starting point for OEM development. Buyers can adjust
            wire diameter, dimensions, tiers, feet, handles, colors and surface finishes for different markets.
          </p>
          <div className="tag-list">
            {product.applications.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <ul className="feature-list">
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="section-heading split">
            <div>
              <p className="eyebrow">Related Models</p>
              <h2>More from This Series</h2>
            </div>
            <Link className="text-link" href={`/products?series=${product.lineSlug}`}>
              View More
            </Link>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
