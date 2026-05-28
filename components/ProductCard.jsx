import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link className="product-card-image" href={`/products/${product.slug}`} aria-label={`View details for ${product.sku}`}>
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        <em>View Details</em>
      </Link>
      <p>{product.lineEnglish}</p>
      <h3>
        <Link href={`/products/${product.slug}`}>{product.sku}</Link>
      </h3>
      <strong>{product.name}</strong>
      <span>
        {product.size} | {product.weight}
      </span>
    </article>
  );
}
