"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function ProductDirectory({ initialSeries, productLines, products }) {
  const [series, setSeries] = useState(initialSeries ?? "all");
  const [query, setQuery] = useState("");

  const activeLine = productLines.find((line) => line.slug === series);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesSeries = series === "all" || product.lineSlug === series;
        const searchable = `${product.sku} ${product.name} ${product.lineName} ${product.size}`.toLowerCase();
        return matchesSeries && (!normalizedQuery || searchable.includes(normalizedQuery));
      }),
    [normalizedQuery, products, series]
  );

  const chooseSeries = (nextSeries) => {
    setSeries(nextSeries);
    const url = nextSeries === "all" ? "/products" : `/products?series=${nextSeries}`;
    window.history.replaceState(null, "", url);
  };

  return (
    <section className="section product-list-section" id="models">
      <div className="directory-toolbar">
        <div>
          <p className="eyebrow">Models</p>
          <h2>{activeLine ? activeLine.name : "All Catalog Models"}</h2>
        </div>
        <label className="directory-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search SKU, series or size"
          />
          {query && (
            <button type="button" aria-label="Clear product search" onClick={() => setQuery("")}>
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <div className="series-filter dynamic-filter" aria-label="Product series filter">
        <button className={series === "all" ? "active" : ""} type="button" onClick={() => chooseSeries("all")}>
          All Products
        </button>
        {productLines.map((line) => (
          <button
            className={series === line.slug ? "active" : ""}
            type="button"
            onClick={() => chooseSeries(line.slug)}
            key={line.slug}
          >
            {line.name}
            <span>{line.products.length}</span>
          </button>
        ))}
      </div>

      <div className="directory-status" aria-live="polite">
        <strong>{visibleProducts.length}</strong>
        <span>{visibleProducts.length === 1 ? "model" : "models"}</span>
      </div>

      {visibleProducts.length > 0 ? (
        <div className="product-grid directory-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No matching models</h3>
          <p>Try another SKU, size or product series.</p>
        </div>
      )}
    </section>
  );
}
