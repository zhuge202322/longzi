import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import InquiryForm from "@/components/InquiryForm";
import ProductLineSlider from "@/components/ProductLineSlider";
import ProductModelSlider from "@/components/ProductModelSlider";
import {
  articles,
  certifications,
  company,
  companyStats,
  exhibitions,
  productLines,
  products,
  whyChooseYankun
} from "@/lib/siteData";

export default function HomePage() {
  const featuredProducts = products.filter((product) =>
    ["yk-001", "yk-008", "yk-037", "yk-042", "yk-092", "yk-135", "yk-176", "yk-179", "yk-199", "yk-214", "yk-225", "yk-258"].includes(product.slug)
  );

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <img src="/assets/site/hero-bathroom-shelf.jpg" alt="" />
        </div>
        <div className="hero-content">
          <p className="eyebrow">Home | Storage | Pet | Outdoor</p>
          <h1 id="hero-title">
            Metal Storage and Wire Products
            <br />
            Built for OEM Supply
          </h1>
          <p>
            Bathroom shelves, kitchen racks, home storage, pet products and mesh rack solutions for retail,
            e-commerce, ODM/OEM and project procurement.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/products">
              Browse Products
            </Link>
            <Link className="button ghost" href="/inquiry">
              Request a Quote
            </Link>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Capability overview">
          <div>
            <strong>{products.length}</strong>
            <span>Catalog models</span>
          </div>
          <div>
            <strong>6</strong>
            <span>Core product lines</span>
          </div>
          <div>
            <strong>15+</strong>
            <span>Years manufacturing experience</span>
          </div>
        </aside>
      </section>

      <section className="quick-links" aria-label="Quick links">
        <Link href="/products">
          <span>01</span>
          Product Directory
        </Link>
        <Link href="/products#solutions">
          <span>02</span>
          Application Areas
        </Link>
        <Link href="/about#quality">
          <span>03</span>
          R&D and Quality
        </Link>
        <a href={company.catalogUrl} target="_blank" rel="noopener">
          <span>04</span>
          Download Catalog
        </a>
      </section>

      <section className="trust-stats" aria-label="Company facts">
        {companyStats.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">Company Profile</p>
          <h2>A manufacturing partner focused on wire, tube and mesh structures</h2>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              Established in {company.established}, {company.legalName} focuses on home storage, kitchen and bathroom
              organization, pet products and outdoor mesh rack items. With {company.experience} of wire product
              manufacturing experience, the factory supports catalog supply, OEM sampling and private-label batches.
            </p>
            <div className="capability-list">
              <article>
                <span>01</span>
                <h3>Certified Quality</h3>
                <p>{whyChooseYankun[0]} with order follow-up from sample validation to final inspection.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Custom Development</h3>
                <p>{whyChooseYankun[2]} for retail assortments, e-commerce SKUs and OEM product programs.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Export Supply</h3>
                <p>{whyChooseYankun[4]} for North America, Europe and Asia-Pacific B2B buyers.</p>
              </article>
            </div>
          </div>
          <Link className="profile-card" href="/about">
            <img src="/assets/yankun/factory/powder-coating-line.jpg" alt="Yankun powder coating workshop" />
          </Link>
        </div>
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Product Lines</p>
            <h2>Six product lines for home organization and wire structure supply</h2>
          </div>
          <Link className="text-link" href="/products">
            View Full Directory
          </Link>
        </div>
        <ProductLineSlider lines={productLines} />
      </section>

      <section className="section showcase" id="solutions">
        <div className="section-heading">
          <p className="eyebrow">Application Areas</p>
          <h2>From bathroom and kitchen storage to outdoor and pet spaces</h2>
        </div>
        <div className="showcase-grid">
          <article>
            <img src="/assets/site/kitchen-basket-scene.jpg" alt="Kitchen dish rack application" />
            <div>
              <h3>Kitchen Countertop and Cabinet Storage</h3>
              <p>Dish draining, seasoning organization, countertop sorting and movable baskets for bundled retail programs.</p>
            </div>
          </article>
          <article>
            <img src="/assets/yankun/products/storage-baskets-real.jpg" alt="Stacked metal storage baskets from Yankun" />
            <div>
              <h3>Storage Baskets and Retail Sets</h3>
              <p>Stackable baskets, cabinet organizers and open wire formats support color, size and packaging customization.</p>
            </div>
          </article>
          <article>
            <img src="/assets/site/heavy-dog-cage-scene.jpg" alt="Heavy-duty dog cage product" />
            <div>
              <h3>Pet Fences and Cages</h3>
              <p>Square-tube fences, heavy-duty dog cages, running cages and accessories for home, retail and outdoor use.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section product-detail" id="selected-models">
        <div className="detail-copy">
          <p className="eyebrow">Selected Models</p>
          <h2>Featured Models</h2>
          <p>
            The catalog has been organized into {products.length} models with extracted product images,
            purchasing dimensions and model-level detail pages.
          </p>
          <Link className="text-link detail-link" href="/products">
            Open Product List
          </Link>
        </div>
        <ProductModelSlider products={featuredProducts} />
      </section>

      <section className="section quality-section" id="quality">
        <div className="quality-visual">
          <img src={certifications[0].image} alt={certifications[0].title} />
        </div>
        <div className="quality-copy">
          <p className="eyebrow">R&D / Quality Control</p>
          <h2>ISO-backed workflow from structure validation to export packing</h2>
          <p>
            The updated material package includes ISO9001 certificate images, factory photos and workshop videos.
            These materials now support a more credible B2B trust module for OEM and wholesale buyers.
          </p>
          <div className="process-list">
            <div>
              <span>01</span>
              <strong>Requirement Check</strong>
              <p>Confirm dimensions, load capacity, color, surface finish, packaging and target market.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Sample Validation</strong>
              <p>Review welding points, wire spacing, balance, assembly convenience and finish consistency.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Batch Delivery</strong>
              <p>Coordinate production, inspection, packaging and shipping documents within the {company.leadTime} window.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section exhibition-section" id="exhibitions">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Exhibition History</p>
            <h2>Seven booth records supporting global buyer conversations</h2>
          </div>
          <Link className="text-link" href="/about#exhibitions">
            View Company Timeline
          </Link>
        </div>
        <div className="exhibition-grid">
          {exhibitions.map((event) => (
            <article key={event.title}>
              <img src={event.image} alt={event.title} />
              <div>
                <span>{event.date}</span>
                <h3>{event.title}</h3>
                <p>{event.theme}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section catalog-section" id="catalog">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">E-Catalogue</p>
            <h2>Catalog and Product Materials</h2>
          </div>
          <a className="button primary" href={company.catalogUrl} target="_blank" rel="noopener">
            Open PDF Catalog
          </a>
        </div>
        <div className="catalog-strip" aria-label="Catalog preview">
          <img src="/assets/site/catalog-page-03.jpg" alt="Bathroom shelf catalog preview" />
          <img src="/assets/yankun/products/storage-baskets-real.jpg" alt="Storage basket product photo" />
          <img src="/assets/site/catalog-page-10.jpg" alt="Home storage shelf catalog preview" />
          <img src="/assets/site/catalog-page-15.jpg" alt="Kitchen storage basket catalog preview" />
        </div>
      </section>

      <section className="section insights-section">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Insights & Guides</p>
            <h2>Purchasing and Display Guides</h2>
          </div>
          <Link className="text-link" href="/articles">
            View All Articles
          </Link>
        </div>
        <div className="article-grid">
          {articles.map((article) => (
            <ArticleCard article={article} key={article.slug} />
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">Contact Us</p>
          <h2>Need samples, pricing or a custom solution?</h2>
          <p>Send us the model number, quantity, finish, packaging requirement or target market for follow-up.</p>
          <dl>
            <div>
              <dt>Company</dt>
              <dd>{company.legalName}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{company.address}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{company.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{company.phone}</dd>
            </div>
          </dl>
        </div>
        <InquiryForm />
      </section>
    </main>
  );
}
