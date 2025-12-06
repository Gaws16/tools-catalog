// Supported locales
export type Locale = "bg" | "en";

// Product data model with i18n support
export interface Product {
  id: string;
  sku: string;
  // Multilingual content
  name: {
    bg: string;
    en: string;
  };
  description: {
    bg: string;
    en: string;
  };
  category: string[]; // Category IDs
  images: string[];
  specifications: {
    material: {
      bg: string;
      en: string;
    };
    size: string; // Usually numeric, can be same
    shankType: {
      bg: string;
      en: string;
    };
    coating?: {
      bg: string;
      en: string;
    };
    application?: {
      bg: string;
      en: string;
    };
    compatibility?: {
      bg: string;
      en: string;
    };
  };
  featured?: boolean;
}

// Category structure with i18n
export interface Category {
  id: string;
  name: {
    bg: string;
    en: string;
  };
  slug: {
    bg: string;
    en: string;
  };
  parentId?: string;
  description?: {
    bg: string;
    en: string;
  };
  image?: string;
}

// Translation keys for UI
export interface Translations {
  [key: string]: {
    bg: string;
    en: string;
  };
}

