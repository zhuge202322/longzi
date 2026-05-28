import ProductLineCard from "@/components/ProductLineCard";

export default function ProductLineSlider({ lines, compact = false }) {
  return (
    <div className={`product-lines${compact ? " compact-lines" : ""}`}>
      {lines.map((line, index) => (
        <ProductLineCard featured={!compact && index === 0} line={line} key={line.slug} />
      ))}
    </div>
  );
}
