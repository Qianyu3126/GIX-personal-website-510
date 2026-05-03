# Portfolio Website Setup Guide

A code version of Qianyu Yang's portfolio site, built with Next.js + React + MongoDB.

## Project Structure

```
├── app/
│   ├── api/               # API routes (backend)
│   │   └── projects/
│   ├── projects/          # Project detail pages
│   ├── about/             # About page
│   ├── page.tsx           # Home page
│   └── layout.tsx         # Root layout
├── lib/
│   ├── db.ts              # Database connection
│   ├── filedb.ts          # Local JSON file storage
│   └── models/
│       └── Project.ts     # Project data model
├── data/
│   └── projects.json      # Local data store
├── scripts/
│   └── seed.ts            # Database seeding script
└── .env.local             # Environment variables
```

## Requirements

- Node.js 18+
- MongoDB (local or Atlas) — optional, since the project also supports local JSON storage

## Installation

### 1. Environment Configuration

Create a `.env.local` file (see `.env.local.example`):

**Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/portfolio
```

**MongoDB Atlas (cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

### 2. Start Local MongoDB (if using a local database)

```bash
# Windows - MongoDB Community Edition
mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### 3. Initialize the Database

Choose one of the following:

**Option A: npm script**
```bash
npm run seed
```

**Option B: API endpoint**
After starting the dev server, visit:
```
http://localhost:3000/api/init
```

## Run the Project

### Development

```bash
npm run dev
```

Visit `http://localhost:3000`

### Production Build

```bash
npm run build
npm run start
```

## Deployment

### Vercel (Recommended)

1. Push the project to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Connect your GitHub repository
4. Set the `MONGODB_URI` environment variable
5. Deploy

### Other Platforms

Any Node.js-compatible platform (Render, Railway, Heroku, etc.) is supported.

## Updating Project Information

### Adding Project Images

Update the `image` field in each project record with an image URL.

You can do this via:

1. **API call**
```bash
curl -X PUT http://localhost:3000/api/projects/01 \
  -H "Content-Type: application/json" \
  -d '{"image":"https://example.com/image.jpg"}'
```

2. **Admin dashboard** (optional)
Build a backend admin panel to manage projects.

3. **Direct database edit**
Connect to MongoDB and edit records directly.

### Editing Project Content

Same options apply for:
- Project title
- Description
- Content
- Tags
- Category

## Database Schema

```typescript
{
  id: string;              // Project number (01-07)
  title: string;           // Project name
  description: string;     // Short description
  category: string;        // Project category
  year: string;            // Year range
  image: string;           // Cover image URL
  content: string;         // Detailed content (Markdown supported)
  tags: string[];          // Project tags
  createdAt: Date;         // Created timestamp
  updatedAt: Date;         // Updated timestamp
}
```

## Project List

1. RESONANCE THROUGH MOTION — Tsinghua University thesis exhibition design
2. COSMIC ARENA — Speculative design project
3. A MOONLIT NIGHT ON THE SPRING RIVER — Installation art presentation
4. MOBIUS STRIP OF AGRICULTURAL LIFE — Commercial exhibition showcase
5. SILVER SPATIAL NAVIGATION SUPPORT — User research investigation
6. JADE RABBIT ON THE RUN — Augmented reality work
7. VISION THERAPY GAMES — Interactive game development

## Tech Stack

- **Framework**: Next.js 16.2.4
- **UI**: React 19.2.4
- **Styling**: Tailwind CSS 4
- **Database**: MongoDB
- **ORM**: Mongoose
- **Language**: TypeScript

## Troubleshooting

### MongoDB Connection Failed

1. Make sure the MongoDB service is running
2. Check the `MONGODB_URI` environment variable
3. Verify network connectivity and firewall settings

### Seed Script Failed

1. Ensure MongoDB is running
2. Clear old data: `mongo --eval "db.projects.deleteMany({})"`
3. Re-run `npm run seed`

### Styles Not Loading

Clear cache and rebuild:
```bash
rm -rf .next
npm run dev
```

## Next Steps

1. Add project image URLs
2. Update About page content
3. Add contact information
4. Deploy to Vercel or another platform
5. Customize styling and theme

## License

MIT
