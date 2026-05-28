import Link from "next/link";

export default function ProductLineCard({ line, featured = false }) {
  return (
    <article className={`line-card${featured ? " featured" : ""}`}>
      <img src={line.image} alt={line.name} />
      <div>
        <span>{line.no}</span>
        <h3>{line.name}</h3>
        <p>{line.summary}</p>
        <small>{line.products.length} catalog models</small>
        <Link href={`/products?series=${line.slug}`}>{line.english}</Link>
      </div>
    </article>
  );
}
