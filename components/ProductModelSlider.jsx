import ProductCard from "@/components/ProductCard";

export default function ProductModelSlider({ products }) {
  return (
    <div className="product-grid featured-model-grid">
      {products.map((product) => (
        <ProductCard product={product} key={product.slug} />
      ))}
    </div>
  );
}
