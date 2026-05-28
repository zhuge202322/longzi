import { FileText, Mail, PackageSearch } from "lucide-react";
import Link from "next/link";

const tools = [
  { label: "Catalog", href: "/Yankun-Metal-Catalog.pdf", icon: FileText },
  { label: "Inquiry", href: "/inquiry", icon: Mail },
  { label: "Products", href: "/products", icon: PackageSearch }
];

export default function FloatingTools() {
  return (
    <aside className="floating-tools" aria-label="Quick tools">
      {tools.map((tool) => {
        const Icon = tool.icon;
        return (
          <Link href={tool.href} key={tool.href}>
            <Icon size={25} aria-hidden="true" />
            <small>{tool.label}</small>
          </Link>
        );
      })}
    </aside>
  );
}
