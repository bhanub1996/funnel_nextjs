# 🚀 Marketing Funnel Platform - Next.js

**Enterprise-grade Multi-Tenant Marketing Automation Funnel Platform with Visual Builder**

Built with Next.js 14, React, Tailwind CSS, and PostgreSQL.

```
┌─────────────────────────────────────────────────────────────┐
│  Universal Renderer + Visual Builder (All-in-One)          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  📱 PUBLIC PAGES              👨‍💼 ADMIN PANEL              │
│  ┌──────────────────┐      ┌──────────────────┐           │
│  │ Universal        │      │ 3-Panel Builder  │           │
│  │ Renderer         │      │ ├─ Left: Tree    │           │
│  │ JSON→Component   │      │ ├─ Center: Prev  │           │
│  │ Server-Side      │      │ └─ Right: Props  │           │
│  └──────────────────┘      └──────────────────┘           │
│           ↓                        ↓                        │
│  ┌──────────────────────────────────────────┐             │
│  │  Next.js API Routes + Prisma ORM         │             │
│  │  ├─ Server Components                    │             │
│  │  ├─ API Routes                           │             │
│  │  └─ PostgreSQL Database                  │             │
│  └──────────────────────────────────────────┘             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## ✨ Features

### Universal Renderer
✅ **Dynamic JSON-based layouts** - No hardcoded components  
✅ **Server-side rendering** - Fast initial page load  
✅ **Multi-tenant support** - Subdomain resolution  
✅ **Responsive design** - Mobile-optimized  
✅ **SEO optimized** - Meta tags, OpenGraph, etc.

### Visual Builder
✅ **3-panel interface** - Layers, preview, properties  
✅ **Drag-and-drop** - Easy section management  
✅ **WYSIWYG editing** - Real-time preview  
✅ **Property inspector** - Style & content editing  
✅ **Device preview** - Desktop, tablet, mobile  

### Backend
✅ **API routes** - All in Next.js  
✅ **Prisma ORM** - Type-safe database  
✅ **PostgreSQL** - Reliable database  
✅ **Lead capture** - Form submissions  
✅ **Analytics** - Lead tracking  

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 13+

### 1. Install & Setup

```bash
# Install dependencies
npm install

# Setup environment
cp .env.local .env.local.example
# Edit .env.local with your database URL

# Setup database
npx prisma migrate dev --name init

# Seed demo data
node scripts/seed.js
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Access Application

- **Dashboard:** http://localhost:3000
- **Public Page:** http://localhost:3000/page/look-young
- **Admin Builder:** http://localhost:3000/admin/pages/[pageId]

## 📁 Project Structure

```
nextjs-funnel-platform/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Dashboard home
│   ├── page/[slug]/page.tsx      # Public page renderer
│   ├── admin/pages/[pageId]/page.tsx # Visual builder
│   ├── api/                      # API routes
│   │   ├── pages/route.ts        # Pages API
│   │   ├── leads/route.ts        # Leads API
│   │   └── pages/[pageId]/route.ts
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
│
├── components/                   # React components
│   ├── renderer/                 # Universal Renderer
│   │   ├── ComponentRegistry.tsx # Component mapper
│   │   └── sections/             # Section components
│   │       ├── HeroSection.tsx
│   │       ├── FeaturesGridSection.tsx
│   │       ├── LeadCaptureForm.tsx
│   │       └── stubs.tsx
│   └── builder/                  # Visual Builder UI
│       ├── Toolbar.tsx
│       ├── LeftPanel.tsx
│       ├── CenterPanel.tsx
│       └── RightPanel.tsx
│
├── lib/                          # Utilities
│   └── prisma.ts                 # Prisma client
│
├── prisma/
│   └── schema.prisma             # Database schema
│
├── scripts/
│   └── seed.js                   # Database seeding
│
├── .env.local                    # Environment variables
├── tailwind.config.js            # Tailwind config
├── tsconfig.json                 # TypeScript config
├── next.config.js                # Next.js config
└── package.json
```

## 🔌 API Documentation

All API routes are in `app/api/`

### Pages API

```bash
# Get pages
GET /api/pages?tenantId=xxx

# Get page by slug
GET /api/pages?slug=look-young

# Create page
POST /api/pages
{
  "tenantId": "xxx",
  "title": "Page Title",
  "slug": "/page-title",
  "sections": [...]
}

# Update page
PUT /api/pages/[pageId]
{
  "sections": [...]
}

# Delete page
DELETE /api/pages/[pageId]
```

### Leads API

```bash
# Capture lead
POST /api/leads
{
  "tenantId": "xxx",
  "pageId": "xxx",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "preferredDate": "2024-01-15T10:00:00Z"
}

# Get leads
GET /api/leads?tenantId=xxx&limit=50&offset=0
```

## 📊 Database Models

```typescript
// Users - Admin accounts
model User {
  id String
  email String @unique
  password String
  firstName String?
  lastName String?
  role String // ADMIN, EDITOR, VIEWER
}

// Tenants - Multi-tenant isolation
model Tenant {
  id String
  name String
  subdomain String @unique
  customDomain String?
  status String // ACTIVE, SUSPENDED
  themeConfig Json
  ownerId String
}

// FunnelPage - Dynamic layouts
model FunnelPage {
  id String
  tenantId String
  title String
  slug String
  sections Json // Array of SectionConfig
  published Boolean
}

// Lead - Captured submissions
model Lead {
  id String
  tenantId String
  pageId String?
  name String
  email String
  phone String?
  preferredDate DateTime?
  additionalData Json
}

// ConfigCache - Performance
model ConfigCache {
  id Int
  tenantId String
  cacheKey String
  cacheData Json
  expiresAt DateTime
}

// EventLog - Audit trail
model EventLog {
  id String
  tenantId String
  eventType String
  eventData Json?
}
```

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Run production build

# Database
npx prisma migrate dev   # Create migrations
npx prisma studio       # Open Prisma Studio
node scripts/seed.js    # Seed demo data
npx prisma db reset     # Reset database

# Database reset
npm run db:reset         # Full reset with migration
```

## 📝 Environment Variables

Create `.env.local`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/funnel_platform"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NODE_ENV="development"
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
DATABASE_URL=your_postgresql_url
```

### Self-Hosted

```bash
# Build
npm run build

# Start
npm run start
```

## 📞 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
psql postgres -c "SELECT version();"

# Verify connection string in .env.local
```

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Prisma Error
```bash
# Reinstall Prisma
rm -rf node_modules
npm install
npx prisma migrate dev
```

## 🎯 Next Steps

1. ✅ Install and setup
2. ✅ Create your first funnel page
3. ✅ Customize sections
4. ✅ Deploy to production
5. ✅ Start capturing leads!

## 📝 Documentation

- **Prisma ORM:** https://www.prisma.io/docs
- **Next.js:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **React:** https://react.dev

## 📄 License

Proprietary - All rights reserved

---

**Ready to build amazing marketing funnels!** 🚀
