import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { company } from "@/lib/siteData";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <BrandMark compact />
        <div>
          <strong>{company.englishName}</strong>
          <p>{company.tagline}</p>
        </div>
      </div>
      <div className="footer-links">
        <Link href="/about">About</Link>
        <Link href="/products">Products</Link>
        <Link href="/articles">Articles</Link>
        <Link href="/inquiry">Contact</Link>
      </div>
      <p className="copyright">© 2026 Ningbo Yankun Metal Products Co., LTD. All rights reserved.</p>
    </footer>
  );
}
