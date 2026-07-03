# ⚡ 5-Minute Quick Start

## Prerequisites
```bash
node --version  # 18+
psql --version  # 13+
```

## Step 1: Install Dependencies (1 min)
```bash
npm install
```

## Step 2: Setup Database (1 min)

### Create PostgreSQL Database
```bash
createdb funnel_platform
```

### Configure Connection
Edit `.env.local`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/funnel_platform"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
```

## Step 3: Setup Database Schema (1 min)
```bash
npx prisma migrate dev --name init
```

## Step 4: Seed Demo Data (1 min)
```bash
node scripts/seed.js
```

Expected output:
```
✅ User created: ...
✅ Tenant created: ...
✅ Page created: ...
📊 Demo Data Created:
   User ID: ...
   Tenant ID: ...
   Page ID: ...
✅ Seeding complete!
```

## Step 5: Start Development Server (1 min)
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🎯 Test the Application

### 1. View Dashboard
- Open: **http://localhost:3000**
- You should see the dashboard with demo page

### 2. View Public Page (Universal Renderer)
- Open: **http://localhost:3000/page/look-young**
- You should see the complete marketing funnel page

### 3. Edit Page (Visual Builder)
- Click "Edit" on the dashboard
- Or visit: **http://localhost:3000/admin/pages/[pageId]**
- You should see the 3-panel builder:
  - Left: Section layers
  - Center: Live preview
  - Right: Property editor

### 4. Test Lead Form
- Scroll to "Schedule Your Consultation" form
- Fill in and submit
- Check console for success

## ✨ What You Get

✅ **Full-Stack Application**
- React components
- Next.js API routes
- PostgreSQL database

✅ **Universal Renderer**
- JSON-based page layouts
- Server-side rendering
- Multi-tenant support

✅ **Visual Builder**
- 3-panel editor interface
- Live preview
- Property inspector

✅ **Lead Capture**
- Form submission
- Database storage
- Email notifications

## 🛠️ Useful Commands

```bash
# Start dev server
npm run dev

# Open database UI
npx prisma studio

# Create database backup
pg_dump funnel_platform > backup.sql

# View TypeScript errors
npm run type-check

# Build for production
npm run build

# Start production server
npm run start
```

## 🐛 Troubleshooting

### "connect ECONNREFUSED"
→ PostgreSQL not running
→ Start: `brew services start postgresql` (macOS)

### "P1003 error"
→ Database doesn't exist
→ Create: `createdb funnel_platform`

### "port 3000 already in use"
→ Use different port: `npm run dev -- -p 3001`

## 📊 Database Credentials

Default:
- Host: `localhost`
- Port: `5432`
- User: `postgres`
- Password: `postgres`
- Database: `funnel_platform`

Edit `.env.local` to change.

## 🚀 Next: Deploy

Once you're satisfied locally:

### Vercel (Easiest)
```bash
npm i -g vercel
vercel
# Set DATABASE_URL in Vercel dashboard
```

### Self-Hosted
```bash
npm run build
npm run start
```

## 📞 Support

- **Full Docs:** See `README.md`
- **Database Issues:** Check Prisma docs
- **Next.js Issues:** Check Next.js docs
- **Component Issues:** Check components/

---

**You're all set! Happy building!** 🎉
