import "@/app/globals.css";
import FloatingTools from "@/components/FloatingTools";
import ScrollExperience from "@/components/ScrollExperience";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata = {
  title: {
    default: "Ningbo Yankun Metal Products | Metal Storage & Wire Products",
    template: "%s | Ningbo Yankun Metal Products"
  },
  description: "Ningbo Yankun Metal Products manufactures bathroom shelves, storage baskets, kitchen racks, pet products and custom mesh rack products."
};

export default function RootLayout({ children }) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body>
        <ScrollExperience />
        <SiteHeader />
        {children}
        <FloatingTools />
        <SiteFooter />
      </body>
    </html>
  );
}
