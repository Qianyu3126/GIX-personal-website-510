# Quick Start Guide

## 5-Minute Setup

### 1. Start MongoDB

**Option A: Docker (easiest)**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**Option B: Local install**
If MongoDB is already installed:
```bash
mongod
```

**Option C: Skip database**
The project also supports local JSON file storage out of the box (see `data/projects.json`). No setup required.

### 2. Start the Dev Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### 3. Initialize the Database

Pick one of the following:

**Option A: API endpoint (fastest)**
```
http://localhost:3000/api/init
```
Or use curl:
```bash
curl -X POST http://localhost:3000/api/init
```

**Option B: npm script**
```bash
npm run seed
```

### 4. Browse the Site

Visit `http://localhost:3000` to view your portfolio.

---

## Adding Project Images

After initialization, all projects are in the database. Add images via:

### Method 1: curl Update

```bash
curl -X PUT http://localhost:3000/api/projects/01 \
  -H "Content-Type: application/json" \
  -d '{
    "image": "https://your-image-url.com/image1.jpg"
  }'
```

Replace `01` with another project number (02-07), and `https://your-image-url.com/image1.jpg` with your image URL.

### Method 2: Postman or Other API Tools

- Method: PUT
- URL: `http://localhost:3000/api/projects/{id}`
- Body (JSON):
```json
{
  "image": "https://your-image-url.com/image.jpg",
  "content": "Detailed project description (optional)"
}
```

### Method 3: Edit JSON Directly

Open `data/projects.json` and update the `image` field for each project.

### Method 4: MongoDB Compass

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Open the `portfolio` database → `projects` collection
4. Edit the `image` field for each project

---

## Project Numbering

| ID | Project Name |
|------|--------|
| 01 | RESONANCE THROUGH MOTION |
| 02 | COSMIC ARENA |
| 03 | A MOONLIT NIGHT ON THE SPRING RIVER |
| 04 | MOBIUS STRIP OF AGRICULTURAL LIFE |
| 05 | SILVER SPATIAL NAVIGATION SUPPORT |
| 06 | JADE RABBIT ON THE RUN |
| 07 | VISION THERAPY GAMES |

---

## Deploy to Vercel (Optional)

### Preparation

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial portfolio setup"
git push origin main
```

2. Visit [vercel.com](https://vercel.com) and sign in

3. Click "New Project" and select your GitHub repository

4. Add an Environment Variable:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

5. Click Deploy

### Configure MongoDB Atlas (Cloud Database)

To use a cloud database instead of local MongoDB:

1. Visit [mongodb.com/cloud](https://www.mongodb.com/cloud)
2. Create a free account and cluster
3. Get the connection string, formatted like:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio
```
4. Update `MONGODB_URI` in `.env.local`

---

## Common Commands

```bash
# Start dev server
npm run dev

# Production build
npm run build
npm start

# Initialize database
npm run seed

# Lint
npm run lint
```

---

## Need Help?

- See the full [SETUP.md](./SETUP.md) documentation
- Check the MongoDB connection string in `.env.local`
- Make sure MongoDB is running

---

## Next Steps

1. Add image URLs for each project
2. Update About page content
3. Update contact email
4. Deploy to Vercel
5. Customize styling and theme (edit Tailwind CSS)

Good luck with your portfolio launch!
