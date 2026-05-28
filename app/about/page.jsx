import Link from "next/link";
import FactoryExperience from "@/components/FactoryExperience";
import PageHero from "@/components/PageHero";
import {
  certifications,
  company,
  companyStats,
  exhibitions,
  factoryCapabilities,
  factoryVideos,
  whyChooseYankun
} from "@/lib/siteData";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Yankun"
        title="A metal products manufacturing partner for brands, channels and project buyers"
        description="Ningbo Yankun Metal Products Co., LTD supplies home storage, kitchen and bathroom organization, pet products and mesh rack items for OEM and wholesale projects."
        image="/assets/yankun/factory/hardware-aisle.jpg"
      />

      <section className="trust-stats about-stats" aria-label="Yankun company facts">
        {companyStats.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="section about-deep">
        <div className="section-heading">
          <p className="eyebrow">Company Profile</p>
          <h2>Product development around wire, tube and mesh structures</h2>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              {company.legalName} was established in {company.established} in Yuyao, Ningbo. The company specializes
              in wire metal products for global B2B buyers, with {company.experience} of manufacturing expertise
              from raw material preparation to finished goods.
            </p>
            <div className="capability-list">
              <article>
                <span>01</span>
                <h3>Development Support</h3>
                <p>Adjust structure, wire diameter, tier quantity, mounting method and packaging combination by scenario.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Manufacturing Experience</h3>
                <p>Support welding, bending, mesh, tube, coating and accessory combinations for six catalog series.</p>
              </article>
              <article>
                <span>03</span>
                <h3>Sales Materials</h3>
                <p>Use catalog images, product parameters, factory photos and exhibition records for channel materials.</p>
              </article>
            </div>
          </div>
          <div className="profile-card">
            <img src="/assets/yankun/factory/powder-coating-workshop.jpg" alt="Yankun powder coating workshop" />
          </div>
        </div>
      </section>

      <section className="section factory-section" id="factory">
        <FactoryExperience
          compact
          certifications={certifications}
          exhibitions={exhibitions}
          factoryCapabilities={factoryCapabilities}
          factoryVideos={factoryVideos}
          whyChoose={whyChooseYankun}
        />
      </section>

      <section className="section quality-section" id="quality">
        <div className="quality-visual">
          <img src={certifications[1].image} alt={certifications[1].title} />
        </div>
        <div className="quality-copy">
          <p className="eyebrow">R&D / Quality Control</p>
          <h2>Quality control starts from the sample stage</h2>
          <p>
            Yankun combines ISO9001 quality management, sample validation, production follow-up and full inspection
            before shipment. Custom colors, sizes, finishes and export-ready packaging can be planned for OEM buyers.
          </p>
          <div className="process-list">
            <div>
              <span>01</span>
              <strong>Structure Confirmation</strong>
              <p>Confirm load capacity, dimensions, tolerance, packed volume and target usage environment.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Process Validation</strong>
              <p>Check welding points, edges, finish consistency, assembly convenience and transport protection.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Production Follow-up</strong>
              <p>Coordinate production, inspection, packaging and shipping materials around a {company.leadTime} lead time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section exhibition-section" id="exhibitions">
        <div className="section-heading">
          <p className="eyebrow">Exhibition History</p>
          <h2>Buyer-facing booth records from 2025 to 2026</h2>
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

      <section className="section contact-panel">
        <div>
          <p className="eyebrow">Company Information</p>
          <h2>Contact Details</h2>
        </div>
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
        <Link className="button primary" href="/inquiry">
          Send Inquiry
        </Link>
      </section>
    </main>
  );
}
