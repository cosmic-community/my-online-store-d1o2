# My Online Store

![My Online Store](https://imgix.cosmicjs.com/4ef344f0-4b07-4030-8a6e-5aaef87ea7d3-pexels-pixabay-264636.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, full-featured e-commerce storefront built with **Next.js 16** and **Cosmic CMS**. Browse products by category, read customer reviews, and enjoy a beautifully responsive shopping experience.

## Features

- 🛍️ **Product Catalog** — Dynamic product listings with images, pricing, and inventory status
- 🏷️ **Category Browsing** — Organized categories with dedicated pages
- ⭐ **Customer Reviews** — Star ratings and feedback on product pages
- 📦 **Inventory Status** — Real-time In Stock / Low Stock / Out of Stock badges
- 📱 **Fully Responsive** — Beautiful on mobile, tablet, and desktop
- 🚀 **Server-Side Rendering** — Fast loads with SEO-optimized pages
- 🎨 **Modern Design** — Clean UI with smooth animations and transitions

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=69a509211223a8f601dc7d9c&clone_repository=69a50a726b2f8399d3d9f6b7)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews."

### Code Generation Prompt

> "Build a Next.js application for an online business called 'My Online Store'. The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [Cosmic CMS](https://www.cosmicjs.com/docs) — Headless content management
- [Tailwind CSS 3](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript 5](https://www.typescriptlang.org/) — Type-safe JavaScript

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) runtime installed
- A [Cosmic](https://www.cosmicjs.com) account with your bucket configured

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd my-online-store

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run the development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Cosmic SDK Examples

### Fetching Products
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Product by Slug
```typescript
const { object: product } = await cosmic.objects
  .findOne({ type: 'products', slug: 'my-product' })
  .props(['id', 'title', 'slug', 'metadata', 'content'])
  .depth(1)
```

### Fetching Reviews for a Product
```typescript
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses the following Cosmic object types:

| Object Type | Slug | Description |
|---|---|---|
| Products | `products` | Product listings with pricing, images, and inventory |
| Categories | `categories` | Product categories with descriptions and images |
| Reviews | `reviews` | Customer reviews with ratings linked to products |

### Environment Variables

| Variable | Description |
|---|---|
| `COSMIC_BUCKET_SLUG` | Your Cosmic bucket slug |
| `COSMIC_READ_KEY` | Your Cosmic read key |
| `COSMIC_WRITE_KEY` | Your Cosmic write key (optional) |

## Deployment

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project on [Vercel](https://vercel.com)
3. Add your environment variables in Project Settings
4. Deploy!

### Netlify

1. Push your code to a Git repository
2. Import the project on [Netlify](https://netlify.com)
3. Set the build command to `bun run build`
4. Add your environment variables in Site Settings
5. Deploy!

<!-- README_END -->