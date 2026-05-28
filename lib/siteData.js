import catalogSpecs from "./catalogSpecs.js";

export const company = {
  name: "Ningbo Yankun Metal Products Co., LTD",
  englishName: "YANKUN Metal Products",
  legalName: "Ningbo Yankun Metal Products Co., LTD",
  established: "2020",
  experience: "15+ years",
  address: "No. 2 Fengming Road, Lizhou Street, Yuyao City, Zhejiang Province, China",
  email: "will526394@gmail.com",
  phone: "+86 13065891326",
  tagline: "Metal storage, kitchen, pet and mesh rack manufacturing partner",
  catalogUrl: "/Yankun-Metal-Catalog.pdf",
  leadTime: "25-35 days",
  markets: "North America, Europe and Asia-Pacific B2B channels"
};

export const companyStats = [
  { value: "2020", label: "Established in Yuyao, Ningbo" },
  { value: "15+", label: "Years of wire product manufacturing experience" },
  { value: "258", label: "Catalog models across six product series" },
  { value: "25-35", label: "Typical day lead-time window after order confirmation" }
];

export const whyChooseYankun = [
  "ISO9001 certified quality management",
  "Factory-direct pricing with competitive MOQ",
  "Custom colors, sizes and surface finishes",
  "Full quality inspection before shipment",
  "Export-ready packaging with custom branding",
  "Catalog models that can move quickly into OEM sampling"
];

export const factoryCapabilities = [
  {
    no: "01",
    title: "Raw Material Preparation",
    description: "Wire, tube and mesh materials are organized for stable batch production and controlled replenishment.",
    image: "/assets/yankun/factory/raw-materials.jpg"
  },
  {
    no: "02",
    title: "Hardware Forming Workshop",
    description: "Bending, welding and forming processes support baskets, shelves, racks, fences and custom wire structures.",
    image: "/assets/yankun/factory/hardware-workshop.jpg"
  },
  {
    no: "03",
    title: "Semi-finished Product Area",
    description: "In-process products are staged by order and structure before finishing, assembly and inspection.",
    image: "/assets/yankun/factory/semi-finished-area.jpg"
  },
  {
    no: "04",
    title: "Powder Coating Line",
    description: "Black, white, chrome-effect, gold and custom color finishes can be planned for different retail channels.",
    image: "/assets/yankun/factory/powder-coating-line.jpg"
  },
  {
    no: "05",
    title: "Assembly and Packing",
    description: "Final assembly, accessories and export-ready packing are arranged around channel and private-label needs.",
    image: "/assets/yankun/factory/hardware-inventory.jpg"
  }
];

export const factoryVideos = [
  {
    title: "Factory Tour",
    description: "A quick look at Yankun's workshop flow and production environment.",
    video: "/assets/yankun/videos/factory-tour.mp4",
    poster: "/assets/yankun/factory/hardware-aisle.jpg"
  },
  {
    title: "Powder Coating Workshop",
    description: "Surface finishing support for metal storage, pet and mesh rack products.",
    video: "/assets/yankun/videos/powder-coating-workshop.mp4",
    poster: "/assets/yankun/factory/powder-coating-workshop.jpg"
  },
  {
    title: "Assembly Workshop",
    description: "Assembly and packing capability for retail and OEM supply projects.",
    video: "/assets/yankun/videos/assembly-workshop.mp4",
    poster: "/assets/yankun/factory/hardware-inventory.jpg"
  }
];

export const certifications = [
  {
    title: "ISO9001 Quality Management Certificate",
    issuer: "Ningbo Yankun Metal Products Co., LTD",
    year: "2025",
    image: "/assets/yankun/certificates/iso9001-yankun-2025.jpg"
  },
  {
    title: "ISO9001 Factory System Certificate",
    issuer: "BSET HOME",
    year: "2025",
    image: "/assets/yankun/certificates/iso9001-bset-home-2025.jpg"
  }
];

export const exhibitions = [
  {
    date: "2025.03",
    title: "Shanghai International Household Goods Fair",
    city: "Shanghai",
    theme: "Household goods and domestic channel development",
    image: "/assets/yankun/exhibitions/shanghai-household-2025.jpg"
  },
  {
    date: "2025.05",
    title: "Hangzhou Factory Expo",
    city: "Hangzhou",
    theme: "Factory-direct supply and regional buyers",
    image: "/assets/yankun/exhibitions/hangzhou-factory-2025.jpg"
  },
  {
    date: "2025.09",
    title: "Shenzhen Cross-Border E-commerce Expo",
    city: "Shenzhen",
    theme: "E-commerce product selection and export channels",
    image: "/assets/yankun/exhibitions/shenzhen-cross-border-2025.jpg"
  },
  {
    date: "2025.11",
    title: "Ningbo Factory Expo",
    city: "Ningbo",
    theme: "Local manufacturing and buyer matching",
    image: "/assets/yankun/exhibitions/ningbo-factory-2025.jpg"
  },
  {
    date: "2025.12",
    title: "Yiwu Factory Expo",
    city: "Yiwu",
    theme: "Wholesale display and product sourcing",
    image: "/assets/yankun/exhibitions/yiwu-factory-2025.jpg"
  },
  {
    date: "2026.04",
    title: "Canton Fair",
    city: "Guangzhou",
    theme: "International trade and export buyers",
    image: "/assets/yankun/exhibitions/canton-fair-2026.jpg"
  },
  {
    date: "2026.05",
    title: "Hangzhou Hardware Fair",
    city: "Hangzhou",
    theme: "Hardware channels, storage products and mesh rack display",
    image: "/assets/yankun/exhibitions/hangzhou-hardware-2026.jpg"
  }
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Articles", href: "/articles" },
  { label: "Inquiry", href: "/inquiry" }
];

const productNameOverrides = {
  "YK-001": "Multi-tier Hanging Bathroom Shelf",
  "YK-002": "Double-tier Hanging Basket Shelf",
  "YK-003": "Floor-standing Multi-tier Shelf",
  "YK-033": "Corner Storage Basket",
  "YK-037": "Rectangular Storage Basket",
  "YK-090": "Square Home Storage Basket",
  "YK-092": "Double-tier Wire Basket Shelf",
  "YK-096": "Folding Wire Table Rack",
  "YK-097": "Folding Metal Table Panel",
  "YK-177": "Kitchen Dish Basket",
  "YK-178": "Double-tier Kitchen Storage Basket",
  "YK-179": "Large-capacity Kitchen Basket",
  "YK-224": "Square Mesh Rack",
  "YK-225": "Round Pot Rack",
  "YK-256": "13-pipe Square Pipe Fence",
  "YK-257": "Wire Running Cage",
  "YK-258": "Heavy-duty Dog Cage"
};

const skuFromNumber = (number) => `YK-${String(number).padStart(3, "0")}`;

function createCatalogProducts({ ranges, namePrefix }) {
  return ranges.flatMap(([start, end]) =>
    Array.from({ length: end - start + 1 }, (_, index) => {
      const sku = skuFromNumber(start + index);
      const imageId = sku.toLowerCase();
      const specs = catalogSpecs[sku] ?? {};

      return {
        sku,
        name: productNameOverrides[sku] ?? `${namePrefix} ${sku}`,
        image: `/assets/products/${imageId}.jpg`,
        size: specs.size ?? "See catalog image",
        weight: specs.weight ?? "See catalog image"
      };
    })
  );
}

export const productLines = [
  {
    slug: "bathroom-shelf",
    no: "01",
    name: "Bathroom Shelf Series",
    english: "Bathroom shelf series",
    summary: "Wall-mounted, floor-standing, corner and multi-tier shelves built for daily bathroom storage.",
    image: "/assets/site/hero-bathroom-shelf.jpg",
    heroImage: "/assets/site/catalog-page-03.jpg",
    features: ["Drill-free and conventional mounting options", "Black, chrome and white finishes", "39 catalog models from YK-001 to YK-039"],
    applications: ["Bathroom storage", "Hotel apartments", "Home retail"],
    products: createCatalogProducts({ namePrefix: "Bathroom Shelf Model", ranges: [[1, 39]] })
  },
  {
    slug: "storage-basket",
    no: "02",
    name: "Storage Basket Series",
    english: "Storage basket series",
    summary: "Open wire baskets for desktops, cabinets, bathrooms and multi-purpose home organization.",
    image: "/assets/yankun/products/storage-baskets-real.jpg",
    heroImage: "/assets/site/catalog-page-06.jpg",
    features: ["Two-side handles for easy moving", "Open wire structure", "50 catalog models from YK-040 to YK-089"],
    applications: ["Desktop organization", "Cabinet layering", "Bathroom supplies"],
    products: createCatalogProducts({ namePrefix: "Storage Basket Model", ranges: [[40, 89]] })
  },
  {
    slug: "home-storage",
    no: "03",
    name: "Home Storage Shelf Series",
    english: "Home storage shelf series",
    summary: "Fruit baskets, desktop shelves, folding racks and bicycle stands with stable metal structures.",
    image: "/assets/site/home-storage-scene.jpg",
    heroImage: "/assets/site/catalog-page-10.jpg",
    features: ["Premium metal appearance", "Desktop and floor-standing structures", "87 catalog models from YK-090 to YK-176"],
    applications: ["Living room and dining table", "Cabinet countertop", "Home retail display"],
    products: createCatalogProducts({ namePrefix: "Home Storage Shelf Model", ranges: [[90, 176]] })
  },
  {
    slug: "kitchen-basket",
    no: "04",
    name: "Kitchen Storage Basket Series",
    english: "Kitchen storage basket series",
    summary: "Dish racks, draining racks, seasoning organizers and countertop storage for kitchen workflows.",
    image: "/assets/site/kitchen-basket-scene.jpg",
    heroImage: "/assets/site/catalog-page-15.jpg",
    features: ["Multi-tier capacity design", "Dish draining and classified storage", "32 catalog models from YK-177 to YK-208"],
    applications: ["Kitchen countertop", "Sink area", "Kitchenware channels"],
    products: createCatalogProducts({ namePrefix: "Kitchen Storage Basket Model", ranges: [[177, 208]] })
  },
  {
    slug: "pet-products",
    no: "05",
    name: "Pet Products Series",
    english: "Pet products series",
    summary: "Pet fences, square-tube pens, wire running cages and heavy-duty dog cages for home and outdoor use.",
    image: "/assets/site/heavy-dog-cage-scene.jpg",
    heroImage: "/assets/site/catalog-page-20.jpg",
    features: ["Square-tube fences and heavy-duty cages", "Optional locks, casters and trays", "18 catalog models across pet cages, fences and accessories"],
    applications: ["Home pet areas", "Outdoor enclosures", "Pet store display"],
    products: createCatalogProducts({ namePrefix: "Pet Product Model", ranges: [[209, 223], [256, 258]] })
  },
  {
    slug: "mesh-rack",
    no: "06",
    name: "Mesh Rack Series",
    english: "Mesh rack series",
    summary: "Grill racks, pot stands, supports, mesh baskets and long wire panels for outdoor and kitchen uses.",
    image: "/assets/site/mesh-rack-scene.jpg",
    heroImage: "/assets/site/catalog-page-18.jpg",
    features: ["Lightweight portable structure", "Round, square and long formats", "32 catalog models from YK-224 to YK-255"],
    applications: ["Camping and grilling", "Kitchen accessories", "Custom mesh structures"],
    products: createCatalogProducts({ namePrefix: "Mesh Rack Model", ranges: [[224, 255]] })
  }
];

export const products = productLines.flatMap((line) =>
  line.products.map((product) => ({
    ...product,
    slug: product.sku.toLowerCase(),
    lineSlug: line.slug,
    lineName: line.name,
    lineEnglish: line.english,
    lineImage: line.image,
    heroImage: line.heroImage,
    applications: line.applications,
    features: line.features
  }))
);

export const articles = [
  {
    slug: "factory-workflow-for-wire-products",
    category: "Factory Capability",
    date: "2026-05-28",
    title: "Inside Yankun's Wire Product Manufacturing Workflow",
    excerpt: "A practical view of raw materials, forming, powder coating, assembly and inspection for metal storage products.",
    image: "/assets/yankun/factory/powder-coating-line.jpg",
    content: [
      "Yankun's production workflow is organized around wire, tube and mesh structures. Raw materials are staged first, then moved into forming, bending and welding processes according to the product family and order requirements.",
      "Surface finishing is a key step for bathroom shelves, kitchen baskets, pet cages and mesh racks. Black, white, chrome-effect, gold and custom color finishes can be selected to match retail positioning and market preference.",
      "Before shipment, products move through assembly, accessory checking, packing and final quality inspection. This process helps buyers control repeat orders, private-label packaging and export delivery schedules."
    ]
  },
  {
    slug: "exhibition-ready-metal-storage-sourcing",
    category: "Exhibition Notes",
    date: "2026-05-22",
    title: "What Buyers Look for at Metal Storage Product Exhibitions",
    excerpt: "Yankun's exhibition history shows how product structure, finish options and catalog breadth support buyer conversations.",
    image: "/assets/yankun/exhibitions/canton-fair-2026.jpg",
    content: [
      "At exhibitions, buyers usually compare product structure first: wire spacing, welding points, tier layout, handles, feet and packed volume. A clear model system makes it easier to build retail or e-commerce assortments.",
      "Finish and color samples are also important. Black and white remain reliable core choices, while gold, chrome-effect and color coating can help a product line stand out for specific channels.",
      "Yankun's exhibition materials cover bathroom, storage, home, kitchen, pet and mesh rack products, giving buyers a faster way to move from catalog selection to sample confirmation."
    ]
  },
  {
    slug: "sku-planning-for-metal-storage",
    category: "Selection Guide",
    date: "2026-05-25",
    title: "How to Plan Metal Storage SKUs for E-commerce",
    excerpt: "Build a stronger product matrix with color, size, scenario bundles and clear price tiers.",
    image: "/assets/site/storage-basket-scene.jpg",
    content: [
      "SKU planning for metal storage products is not about listing as many models as possible. The goal is to help buyers and end users understand usage scenarios at a glance. Bathroom, kitchen, desktop and cabinet storage can each be organized into basic, upgraded and bundled options.",
      "For color planning, black, white and chrome are reliable core finishes, while gold and colorful coating can create more distinctive display effects. For sizing, narrow, standard and large-capacity formats create a clear price ladder.",
      "For branded OEM projects, it is usually safer to begin with an existing catalog structure, adjust dimensions, feet, hooks and packaging, and then move into exclusive structures after sample validation."
    ]
  },
  {
    slug: "finish-options-for-wire-products",
    category: "Material & Finish",
    date: "2026-05-18",
    title: "How to Choose Black, Chrome, Gold and Color Coatings",
    excerpt: "Different finishes influence product appearance, cleaning, display style and target pricing.",
    image: "/assets/site/home-storage-scene.jpg",
    content: [
      "Black coating works well for modern home, bathroom and pet products. It gives a stable visual impression and makes wire structures stand out in online images. White is suitable for kitchens and bathrooms where a clean and light impression matters.",
      "Chrome is often used for kitchen and bathroom products that need a clean and durable look. Gold is more suitable for fruit baskets, desktop racks and gift channels. Color coating can help kitchen draining racks and younger e-commerce lines stand out.",
      "The final choice should also consider target market, packaging method and transportation friction. For frequently handled products, finish consistency and edge treatment are especially important."
    ]
  },
  {
    slug: "from-catalog-to-oem",
    category: "ODM/OEM",
    date: "2026-05-10",
    title: "From Catalog Model to OEM Product Development",
    excerpt: "Use existing catalog models as a starting point for structure, color, packaging and sales material customization.",
    image: "/assets/site/kitchen-basket-scene.jpg",
    content: [
      "Catalog models shorten early development communication. Buyers can first choose a base structure close to the target scenario, then confirm size, load capacity, tier quantity, installation method and finish.",
      "The second step is sample validation. For wire and mesh products, key checks include welding points, flatness, foot stability, hook convenience and whether the product is protected after packaging.",
      "Once the structure is stable, brand packaging, manuals, product images and e-commerce materials can be developed as a consistent set. This helps control cost while leaving room for future product extensions."
    ]
  }
];

export function findProduct(slug) {
  return products.find((product) => product.slug === slug);
}

export function findProductLine(slug) {
  return productLines.find((line) => line.slug === slug);
}

export function findArticle(slug) {
  return articles.find((article) => article.slug === slug);
}
