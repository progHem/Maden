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
git clone https://github.com/your-username/maden-store.git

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
├── src/
│   ├── app.js                 # Main entry point
│   ├── index.css              # Global styles
│   ├── js/
│   │   ├── components/
│   │   │   ├── custom-product-options.js   # Product customization
│   │   │   ├── gift-service.js             # Gift service
│   │   │   └── custom-slider.js            # Slider component
│   │   └── product.js                      # Product page logic
├── theme/
│   ├── templates/
│   │   ├── product.twig       # Product page template
│   │   └── ...
│   └── assets/                # Compiled assets
├── tests/                     # Unit tests
└── README.md                  # This file
```

## 📝 Libraries Used

- **Alpine.js** - Reactive UI framework
- **Tailwind CSS** - Utility-first CSS
- **Swiper.js** - Touch slider
- **PhotoSwipe** - Image lightbox
- **Vite** - Build tool
- **Vitest** - Unit testing
