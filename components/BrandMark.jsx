import Link from "next/link";

export default function BrandMark({ compact = false }) {
  return (
    <Link className="brand" href="/" aria-label="Yankun Metal Products home">
      <span className="brand-mark" aria-hidden="true" />
      <span>
        <strong>YANKUN</strong>
        {!compact && <small>Metal Products</small>}
      </span>
    </Link>
  );
}
