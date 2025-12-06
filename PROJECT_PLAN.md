# Drill Bits & Accessories Catalog - Project Plan

## Project Overview

A professional catalog website for drill bits and accessories. The site will showcase products without prices, encouraging customers to contact via email or phone for custom quotes.

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Internationalization**: Next.js built-in i18n routing (Bulgarian primary, English secondary)
- **Data Management**: JSON files or simple data structure (can be upgraded to CMS/database later)

---

## Core Features

### 1. **Homepage**

- Hero section with company branding
- Featured product categories
- Quick navigation to popular categories
- Contact information prominently displayed
- Call-to-action buttons (Contact Us, Browse Catalog)

### 2. **Product Catalog**

- **Product Listing Page**

  - Grid/list view toggle
  - Product cards with:
    - Product image
    - Product name
    - Category tags
    - Key specifications (size, material, etc.)
    - "Request Quote" button
  - Pagination or infinite scroll
  - Products per page selector

- **Product Detail Page**
  - Large product image gallery (multiple angles)
  - Product name and SKU/Part number
  - Detailed specifications table:
    - Material (HSS, Carbide, etc.)
    - Size/Dimensions
    - Shank type
    - Coating
    - Application/Use case
    - Compatibility
  - Description/Features
  - Related products
  - "Request Quote" button (prominent)
  - Share functionality

### 3. **Category System**

- Hierarchical categories:
  - **Main Categories**:
    - Drill Bits (by material, size, type)
    - Accessories (holders, extensions, adapters)
    - Specialty Tools
  - **Subcategories**:
    - By Material: HSS, Carbide, Cobalt, etc.
    - By Type: Twist, Step, Countersink, etc.
    - By Size: Metric, Imperial
  - Category pages with filtering
  - Breadcrumb navigation

### 4. **Search & Filtering**

- **Search Bar**

  - Global search in header
  - Search by product name, SKU, description
  - Autocomplete suggestions
  - Search results page

- **Advanced Filters**
  - Filter by category
  - Filter by material
  - Filter by size range
  - Filter by shank type
  - Filter by coating
  - Clear filters option
  - Active filters display

### 5. **Contact Features**

- **Contact Information**

  - Phone number (clickable for mobile)
  - Email address (mailto link)
  - Business hours
  - Physical address (if applicable)
  - Contact form (optional)

- **Quote Request System**
  - "Request Quote" buttons on products
  - Quote request form:
    - Product selection (pre-filled if from product page)
    - Quantity
    - Customer name
    - Email
    - Phone
    - Company (optional)
    - Additional notes/message
  - Confirmation message after submission

### 6. **Navigation & Layout**

- **Header**

  - Logo
  - Main navigation menu
  - Search bar
  - Contact info (phone/email)
  - Mobile hamburger menu

- **Footer**
  - Company information
  - Quick links (Categories, About, Contact)
  - Contact information
  - Social media links (if applicable)
  - Copyright

### 7. **Additional Pages**

- **About Us** (optional)

  - Company history
  - Why choose us
  - Quality standards

- **Contact Page**
  - Contact form
  - Map (if physical location)
  - Contact details
  - Business hours

### 8. **Internationalization (i18n)**

- **Language Support**

  - Bulgarian (bg) - Primary/default language
  - English (en) - Secondary language
  - Language switcher in header
  - URL-based routing: `/bg/...` and `/en/...`
  - Default route (root `/`) redirects to Bulgarian

- **Translated Content**

  - All UI text (buttons, labels, navigation)
  - Product names and descriptions
  - Category names
  - Form labels and messages
  - Error messages
  - SEO metadata (titles, descriptions)

- **Language Detection**
  - Browser language detection (optional)
  - Manual language selection
  - Persistent language preference (localStorage/cookies)

---

## Technical Architecture

### Data Structure

```typescript
// Supported locales
type Locale = "bg" | "en";

// Product data model with i18n support
interface Product {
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
interface Category {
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
interface Translations {
  [key: string]: {
    bg: string;
    en: string;
  };
}
```

### File Structure

```
app/
  ├── [locale]/                 # Locale-based routing (bg, en)
  │   ├── layout.tsx            # Locale-specific layout
  │   ├── page.tsx              # Homepage
  │   ├── catalog/
  │   │   ├── page.tsx          # Catalog listing
  │   │   └── [slug]/
  │   │       └── page.tsx      # Product detail
  │   ├── category/
  │   │   └── [slug]/
  │   │       └── page.tsx      # Category page
  │   ├── search/
  │   │   └── page.tsx          # Search results
  │   ├── contact/
  │   │   └── page.tsx          # Contact page
  │   └── about/
  │       └── page.tsx          # About page
  ├── page.tsx                  # Root redirect to /bg
  ├── components/
  │   ├── ui/                   # shadcn components
  │   ├── ProductCard.tsx
  │   ├── ProductGallery.tsx
  │   ├── ProductSpecs.tsx
  │   ├── FilterPanel.tsx
  │   ├── SearchBar.tsx
  │   ├── QuoteRequestForm.tsx
  │   ├── Header.tsx
  │   ├── Footer.tsx
  │   └── LanguageSwitcher.tsx  # Language selector
  ├── lib/
  │   ├── i18n/
  │   │   ├── config.ts         # i18n configuration
  │   │   ├── translations.ts   # Translation strings
  │   │   └── utils.ts          # Translation helpers
  │   ├── data.ts               # Product data functions
  │   ├── utils.ts
  │   └── types.ts              # TypeScript types
  └── public/
      └── images/
          └── products/         # Product images
```

---

## UI/UX Considerations

### Design Principles

- **Clean & Professional**: Industrial/tool aesthetic
- **Easy Navigation**: Clear category structure
- **Mobile-First**: Responsive design for all devices
- **Fast Loading**: Optimized images and lazy loading
- **Accessibility**: WCAG compliant

### Key UI Components (shadcn/ui)

- Button (for CTAs)
- Card (product cards)
- Dialog (quote request modal)
- Input, Textarea (forms)
- Select (filters)
- Badge (category tags)
- Tabs (product details)
- Sheet (mobile menu)
- Accordion (specifications)

### Color Scheme Suggestions

- Primary: Industrial blue or dark gray
- Accent: Orange or yellow (for CTAs)
- Background: White/light gray
- Text: Dark gray/black

---

## Implementation Phases

### Phase 1: Foundation (Week 1)

- [ ] Set up shadcn/ui
- [ ] Configure Next.js i18n routing (Bulgarian primary, English secondary)
- [ ] Set up translation system and structure
- [ ] Create basic layout (Header, Footer) with language switcher
- [ ] Set up routing structure with locale support
- [ ] Create data structure/types with i18n support
- [ ] Design system setup (colors, typography)

### Phase 2: Core Catalog (Week 2)

- [ ] Product listing page (with i18n)
- [ ] Product detail page (with i18n)
- [ ] Product card component (with i18n)
- [ ] Image optimization setup
- [ ] Basic category navigation (with i18n)
- [ ] Translate all UI elements to Bulgarian and English

### Phase 3: Search & Filter (Week 3)

- [ ] Search functionality
- [ ] Filter panel
- [ ] Category pages
- [ ] Search results page

### Phase 4: Contact & Quote (Week 4)

- [ ] Contact page
- [ ] Quote request form
- [ ] Contact information display
- [ ] Form validation and submission

### Phase 5: Polish & Optimization (Week 5)

- [ ] Responsive design refinement
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Accessibility improvements
- [ ] Testing

---

## Future Enhancements (Optional)

- Product comparison feature
- Favorites/Wishlist
- PDF catalog download (with language selection)
- Admin panel for product management
- Integration with email service (SendGrid, etc.)
- Analytics integration
- Additional languages (if needed)
- Product videos
- Customer testimonials

---

## Success Metrics

- Easy product discovery
- Clear contact path
- Fast page load times
- Mobile-friendly experience
- Professional appearance

---

## Internationalization Implementation Details

### Next.js i18n Routing Strategy

Using Next.js App Router's built-in internationalization with the `[locale]` dynamic segment:

- **URL Structure**:
  - Bulgarian (default): `/bg/` or `/` (redirects to `/bg`)
  - English: `/en/`
  - Example: `/bg/catalog`, `/en/catalog`

### Translation Management

- **Translation Files**: Centralized translation objects in `lib/i18n/translations.ts`
- **Translation Keys**: Use consistent key naming (e.g., `nav.home`, `product.requestQuote`)
- **Helper Functions**: Create `t()` function for easy translation access
- **Type Safety**: TypeScript types for translation keys

### Content Strategy

- **Product Data**: Store multilingual product names and descriptions in data structure
- **UI Text**: All buttons, labels, and messages in translation files
- **SEO**: Language-specific metadata for each page
- **Fallbacks**: Default to Bulgarian if translation missing

### Language Switcher

- Component in header for easy language switching
- Preserves current page/route when switching languages
- Visual indicator of current language
- Accessible design (ARIA labels)

---

## Next Steps

1. Review and approve this plan
2. Set up Next.js i18n routing configuration
3. Set up shadcn/ui components
4. Create translation structure and initial translations (Bulgarian/English)
5. Create initial data structure with sample products (multilingual)
6. Begin Phase 1 implementation
