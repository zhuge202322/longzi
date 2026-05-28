import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/PageHero";
import { company } from "@/lib/siteData";

export const metadata = {
  title: "Inquiry"
};

export default async function InquiryPage({ searchParams }) {
  const query = await searchParams;
  const selectedProduct = query?.product || "";

  return (
    <main>
      <PageHero
        eyebrow="Inquiry"
        title="Submit a sample, quotation or customization request"
        description="Share model number, quantity, dimensions, finish, packaging or target market, and we will prepare the follow-up information."
        image="/assets/site/storage-basket-scene.jpg"
      />

      <section className="contact-section inquiry-page-section">
        <div className="contact-copy">
          <p className="eyebrow">Contact Us</p>
          <h2>Send your product requirements</h2>
          <p>Use this page for sample requests, price inquiries, OEM projects or catalog model selection.</p>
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
        <InquiryForm selectedProduct={selectedProduct} />
      </section>

      <section className="section inquiry-notes">
        <div className="section-heading">
          <p className="eyebrow">Request Checklist</p>
          <h2>Information to include</h2>
        </div>
        <div className="capability-list">
          <article>
            <span>01</span>
            <h3>Model Number</h3>
            <p>Use catalog model numbers such as YK-001 or YK-179, or describe the target application.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Order Quantity</h3>
            <p>Sample quantity, trial order and annual forecast help shape pricing and packaging suggestions.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Customization Needs</h3>
            <p>Dimensions, finish, packaging, labels and target market details can be shared in advance.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
