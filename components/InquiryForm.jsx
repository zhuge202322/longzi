"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { productLines } from "@/lib/siteData";

export default function InquiryForm({ selectedProduct = "" }) {
  const [sent, setSent] = useState(false);

  return (
    <form className="contact-form" aria-label="Inquiry form">
      <label>
        Name
        <input type="text" placeholder="Your name" />
      </label>
      <label>
        Email
        <input type="email" placeholder="name@company.com" />
      </label>
      <label>
        Product interest
        <select defaultValue={selectedProduct}>
          {selectedProduct && <option value={selectedProduct}>{selectedProduct}</option>}
          {productLines.map((line) => (
            <option key={line.slug}>{line.name}</option>
          ))}
        </select>
      </label>
      <label>
        Requirement details
        <textarea placeholder="Model, quantity, size, color, packaging or target market" />
      </label>
      <button
        className="button primary"
        type="button"
        onClick={() => {
          setSent(true);
          window.setTimeout(() => setSent(false), 1800);
        }}
      >
        <Send size={17} aria-hidden="true" />
        {sent ? "Inquiry saved" : "Submit Inquiry"}
      </button>
    </form>
  );
}
