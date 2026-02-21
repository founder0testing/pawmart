# PawMart

**A trusted marketplace for pet owners to buy and sell pet supplies, services, and more.**

PawMart connects pet lovers in a safe, community-driven platform where they can find everything their pets need—from food and toys to grooming services and adoption opportunities.

---

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm installed

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## Architecture Overview

### Project Structure

```
pawmart/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Landing page with hero, features, categories
│   ├── browse/            # Browse marketplace listings
│   │   └── page.tsx
│   └── sell/              # Create new listings
│       └── page.tsx
├── public/                # Static assets
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── README.md             # This file
```

### Key Pages

- **Landing Page (`/`)**: Hero section with value proposition, search bar, feature highlights, category grid, and CTA
- **Browse Page (`/browse`)**: Marketplace listings with filtering sidebar (category, price, location), grid view with mock data
- **Sell Page (`/sell`)**: Multi-step form for creating listings with photo upload, categorization, pricing, and description

### Design System

- **Colors**: Orange brand palette (`brand-50` to `brand-900`) representing warmth and pet friendliness
- **Typography**: Inter font for clean, modern readability
- **Components**: Built with Tailwind CSS for rapid, consistent styling
- **Icons**: Lucide React for sharp, accessible icons

---

## Tech Stack

### Core Framework
- **Next.js 14**: React framework with App Router for server components, routing, and SSR
  - *Why*: Best-in-class developer experience, SEO-friendly, fast page loads, easy deployment

### Styling
- **Tailwind CSS**: Utility-first CSS framework
  - *Why*: Rapid prototyping, consistent design system, minimal CSS bundle size
- **Lucide React**: Icon library
  - *Why*: Modern, customizable, tree-shakeable icons

### Future Additions (Not Yet Implemented)
- **Prisma + PostgreSQL**: Database ORM and relational database for listings, users, transactions
- **NextAuth.js**: Authentication with social logins (Google, Facebook)
- **Stripe**: Payment processing for transactions
- **Cloudinary/S3**: Image hosting and optimization
- **Vercel**: Production hosting with edge functions

---

## Next Steps

This is a functional MVP scaffold. To build a production marketplace:

1. **Set up database**: Add Prisma schema with User, Listing, Transaction models
2. **Implement auth**: Integrate NextAuth.js with social providers
3. **Add backend API**: Create API routes for CRUD operations on listings
4. **Connect forms**: Wire up browse filters and sell form to real data
5. **Payment flow**: Integrate Stripe for secure transactions
6. **Image uploads**: Add Cloudinary integration for photo hosting
7. **Search**: Implement full-text search with Algolia or Postgres FTS
8. **Messaging**: Add in-app messaging between buyers and sellers

---

## Contributing

PawMart is currently in early development. Contributions, ideas, and feedback are welcome!

---

## License

MIT
