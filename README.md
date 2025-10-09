# 🌸 Maden Store - Zid Custom Theme Task

Advanced e-commerce theme for Zid platform with product customization features.

## 📋 Features

- ✅ Fully responsive design
- ✅ Product customization (Material, Color, Printed Text)
- ✅ Real-time price calculation
- ✅ Gift service integration
- ✅ Advanced image gallery with PhotoSwipe
- ✅ Cross-browser compatible

## 🚀 Quick Start

### Prerequisites

- Node.js >= 16.x
- npm >= 8.x

### Installation

```bash
# Clone the repository
git clone https://github.com/progHem/Maden.git

# Navigate to project directory
cd maden-store

# Install dependencies
npm install

```

### Development

```bash
# Build for production
npm run build

# Run and create output.zip file
npm run publish
```

## 📄 Implementation Details

### Home Page

- **Main Slider:** Hero section with Swiper.js carousel featuring promotional banners
- **Products Slider:** Dynamic product showcase with lazy loading
- **Categories Slider:** Interactive category navigation with custom-slider component
- **Special Category Section:** Featured products with filters
- **Testimonials:** Customer reviews carousel
- **Performance:** Optimized images, code splitting, lazy loading modules

### Product Page

- **Image Gallery:** Vertical thumbnails + main image with PhotoSwipe lightbox
- **Product Options:** Dynamic variant selection with real-time price updates
- **Customization Component:**
  - Material selection
  - Color
  - Printed text
  - Real-time price calculation (+fees)
- **Gift Service:** Related products slider from specific category (mandatory selection)
- **Add to Cart:** Validates options + gift selection before adding
- **Stock Notification:** Email alert for out-of-stock items

## 📁 Project Structure

```
maden-store/
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite build configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── README.md                # Project documentation
├── output.zip               # Production build archive
├── src/
│   ├── app.js              # Main entry point
│   ├── index.css           # Global styles with Tailwind
│   └── js/
│       ├── dateFormatter.js             # Date formatting utility
│       ├── product-customization.js     # Product page Alpine component
│       └── components/
│           ├── custom-slider.js        # Reusable slider component
│           └── gift-service.js         # Gift service web component
├── theme/
│   ├── layout.twig                     # Main layout template
│   ├── header.twig                     # Header component
│   ├── footer.twig                     # Footer component
│   ├── assets/
│   │   ├── app.js                      # Compiled JavaScript
│   │   ├── product.js                  # Product page JavaScript
│   │   ├── style.css                   # Compiled CSS
│   │   ├── business_center.png         # Business icon asset
│   │   ├── product-img.svg             # Product placeholder image
│   │   ├── Rubik-Bold.woff2           # Font files
│   │   ├── Rubik-Light.woff2
│   │   ├── Rubik-Regular.woff2
│   │   └── Rubik-SemiBold.woff2
│   ├── common/
│   │   ├── accordion-item.twig         # Accordion component
│   │   ├── customer-reviews-add.twig   # Add review form
│   │   ├── customer-reviews.twig       # Reviews display
│   │   ├── header-lang.twig            # Language switcher
│   │   ├── header-search-mega.twig     # Mega search component
│   │   ├── header-search.twig          # Search overlay
│   │   ├── heading.twig                # Heading component
│   │   ├── link.twig                   # Link component
│   │   ├── logo.twig                   # Logo component
│   │   ├── pagination.twig             # Pagination component
│   │   ├── product-card.twig           # Product card component
│   │   ├── product-question-add.twig   # Add question form
│   │   ├── product-questions.twig      # Questions display
│   │   ├── product-rating.twig         # Rating component
│   │   ├── related.twig                # Related products
│   │   ├── sidemenu.twig               # Side navigation
│   │   ├── toast.twig                  # Toast notifications
│   │   └── variants-list.twig          # Product variants list
│   ├── locals/
│   │   ├── ar.json                     # Arabic translations
│   │   └── en.json                     # English translations
│   ├── modules/
│   │   ├── blogs.twig                  # Blogs section
│   │   ├── brands.twig                 # Brands section
│   │   ├── categories-slider.twig      # Categories carousel
│   │   ├── gallery.twig                # Image gallery
│   │   ├── main-slider.twig            # Hero slider
│   │   ├── products-slider.twig        # Products carousel
│   │   ├── special-category.twig       # Featured category
│   │   └── testimonials.twig           # Customer testimonials
│   └── templates/
│       ├── 404.twig                    # Not found page
│       ├── account-addresses.twig      # User addresses
│       ├── account-orders.twig         # Order history
│       ├── account-profile.twig        # User profile
│       ├── blog.twig                   # Single blog post
│       ├── blogs.twig                  # Blog listing
│       ├── cart.twig                   # Shopping cart
│       ├── categories.twig             # Categories page
│       ├── category.twig               # Single category
│       ├── faqs.twig                   # FAQ page
│       ├── home.twig                   # Homepage
│       ├── product.twig                # Product details
│       ├── products.twig               # Products listing
│       ├── search.twig                 # Search results
│       └── shipping-and-payments.twig  # Shipping info
```

// ...existing code...

## 📝 Libraries Used

- **Alpine.js** - Reactive UI framework
- **Tailwind CSS** - Utility-first CSS
- **Swiper.js** - Touch slider
- **PhotoSwipe** - Image lightbox
- **Vite** - Build tool
- **Vitest** - Unit testing

## 🧩 Components Architecture

### Web Components

- `custom-slider` - Reusable Swiper.js wrapper
- `gift-service` - Gift product selection component

### Alpine.js Components

- `productPage` - Product page state management
- `cart` - Shopping cart functionality
- `search` - Search interface

### Twig Components

- Reusable UI components in `common/`
- Layout components in `components/`
- Content sections in `sections/`

## 🔧 Configuration Files

- `vite.config.js` - Build configuration and asset processing
- `tailwind.config.js` - Custom design system and utilities
- `package.json` - Dependencies and build scripts
- `theme.json` - Zid theme settings and metadata
