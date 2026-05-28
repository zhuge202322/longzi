import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProductDirectory from "@/components/ProductDirectory";
import ProductLineSlider from "@/components/ProductLineSlider";
import { productLines, products } from "@/lib/siteData";

export const metadata = {
  title: "Products"
};

export default async function ProductsPage({ searchParams }) {
  const query = await searchParams;
  const selectedSeries = query?.series;
  const selectedLine = productLines.find((line) => line.slug === selectedSeries);

  return (
    <main>
      <PageHero
        eyebrow="Product Directory"
        title="Metal Storage and Wire Product Catalog"
        description="Browse 258 catalog models by product line, from bathroom shelves and storage baskets to pet fences and mesh racks."
        image="/assets/site/catalog-page-03.jpg"
      />

      <section className="section product-index">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Product Lines</p>
            <h2>Select a Product Series</h2>
          </div>
          <Link className="text-link" href="/inquiry">
            Submit Selection Request
          </Link>
        </div>
        <ProductLineSlider compact lines={productLines} />
      </section>

      <ProductDirectory
        initialSeries={selectedLine?.slug}
        productLines={productLines}
        products={products}
      />
    </main>
  );
}
