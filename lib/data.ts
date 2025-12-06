import { Product, Category, Locale } from "@/lib/types";

// Sample Categories
export const categories: Category[] = [
  {
    id: "drill-bits-hss",
    name: {
      bg: "HSS Свредла",
      en: "HSS Drill Bits",
    },
    slug: {
      bg: "hss-svredla",
      en: "hss-drill-bits",
    },
    description: {
      bg: "Високоскоростни стоманени свредла",
      en: "High-speed steel drill bits",
    },
    parentId: "drill-bits",
  },
  {
    id: "drill-bits-carbide",
    name: {
      bg: "Карбидни Свредла",
      en: "Carbide Drill Bits",
    },
    slug: {
      bg: "karbidni-svredla",
      en: "carbide-drill-bits",
    },
    description: {
      bg: "Карбидни свредла за твърди материали",
      en: "Carbide drill bits for hard materials",
    },
    parentId: "drill-bits",
  },
  {
    id: "drill-bits",
    name: {
      bg: "Свредла",
      en: "Drill Bits",
    },
    slug: {
      bg: "svredla",
      en: "drill-bits",
    },
    description: {
      bg: "Широк асортимент от свредла",
      en: "Wide range of drill bits",
    },
  },
  {
    id: "accessories",
    name: {
      bg: "Аксесоари",
      en: "Accessories",
    },
    slug: {
      bg: "aksesoari",
      en: "accessories",
    },
    description: {
      bg: "Държачи и аксесоари за свредла",
      en: "Holders and accessories for drill bits",
    },
  },
];

// Sample Products
export const products: Product[] = [
  {
    id: "db-001",
    sku: "DB-HSS-3MM",
    name: {
      bg: "HSS Свредло 3mm",
      en: "HSS Drill Bit 3mm",
    },
    description: {
      bg: "Висококачествено HSS свредло с диаметър 3mm, подходящо за метал, дърво и пластмаса.",
      en: "High-quality HSS drill bit with 3mm diameter, suitable for metal, wood, and plastic.",
    },
    category: ["drill-bits", "drill-bits-hss"],
    images: ["/images/products/db-001.jpg"],
    specifications: {
      material: {
        bg: "HSS (Високоскоростна стомана)",
        en: "HSS (High-Speed Steel)",
      },
      size: "3mm",
      shankType: {
        bg: "Цилиндрична",
        en: "Cylindrical",
      },
      coating: {
        bg: "Титаново покритие",
        en: "Titanium Coating",
      },
      application: {
        bg: "Метал, Дърво, Пластмаса",
        en: "Metal, Wood, Plastic",
      },
    },
    featured: true,
  },
  {
    id: "db-002",
    sku: "DB-HSS-5MM",
    name: {
      bg: "HSS Свредло 5mm",
      en: "HSS Drill Bit 5mm",
    },
    description: {
      bg: "HSS свредло с диаметър 5mm, идеално за общи строителни и ремонтни работи.",
      en: "HSS drill bit with 5mm diameter, ideal for general construction and repair work.",
    },
    category: ["drill-bits", "drill-bits-hss"],
    images: ["/images/products/db-002.jpg"],
    specifications: {
      material: {
        bg: "HSS (Високоскоростна стомана)",
        en: "HSS (High-Speed Steel)",
      },
      size: "5mm",
      shankType: {
        bg: "Цилиндрична",
        en: "Cylindrical",
      },
      coating: {
        bg: "Черно оксидирано",
        en: "Black Oxide",
      },
      application: {
        bg: "Метал, Дърво",
        en: "Metal, Wood",
      },
    },
    featured: true,
  },
  {
    id: "db-003",
    sku: "DB-CARBIDE-6MM",
    name: {
      bg: "Карбидно Свредло 6mm",
      en: "Carbide Drill Bit 6mm",
    },
    description: {
      bg: "Карбидно свредло за твърди материали като бетон, тухли и камък.",
      en: "Carbide drill bit for hard materials such as concrete, bricks, and stone.",
    },
    category: ["drill-bits", "drill-bits-carbide"],
    images: ["/images/products/db-003.jpg"],
    specifications: {
      material: {
        bg: "Карбид",
        en: "Carbide",
      },
      size: "6mm",
      shankType: {
        bg: "SDS Plus",
        en: "SDS Plus",
      },
      application: {
        bg: "Бетон, Тухли, Камък",
        en: "Concrete, Bricks, Stone",
      },
    },
    featured: true,
  },
  {
    id: "acc-001",
    sku: "ACC-HOLDER-13MM",
    name: {
      bg: "Държач за Свредла 13mm",
      en: "Drill Bit Holder 13mm",
    },
    description: {
      bg: "Здрав държач за свредла с капацитет до 13mm, с удобен дизайн за лесно съхранение.",
      en: "Sturdy drill bit holder with capacity up to 13mm, with convenient design for easy storage.",
    },
    category: ["accessories"],
    images: ["/images/products/acc-001.jpg"],
    specifications: {
      material: {
        bg: "Пластмаса",
        en: "Plastic",
      },
      size: "13mm max",
      shankType: {
        bg: "Универсален",
        en: "Universal",
      },
      application: {
        bg: "Съхранение на свредла",
        en: "Drill bit storage",
      },
    },
  },
];

// Helper functions
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(
  categoryId: string
): Product[] {
  return products.filter((p) => p.category.includes(categoryId));
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getAllProducts(): Product[] {
  return products;
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(
  slug: string,
  locale: Locale
): Category | undefined {
  return categories.find((c) => c.slug[locale] === slug);
}

export function searchProducts(query: string, locale: Locale): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name[locale].toLowerCase().includes(lowerQuery) ||
      p.sku.toLowerCase().includes(lowerQuery) ||
      p.description[locale].toLowerCase().includes(lowerQuery)
  );
}

