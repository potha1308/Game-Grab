# 🚀 Quick Setup Guide

**GAME GRAB** - Get this running in 5 minutes!

---

## Prerequisites

- **Node.js** 18+ ([Download here](https://nodejs.org/))
- **Git** ([Download here](https://git-scm.com/))
- A code editor (VS Code recommended)

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/potha1308/game-grab.git
cd game-grab
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- Next.js (React framework)
- Tailwind CSS (styling)
- Lucide React (icons)

### 3. Run the Development Server

```bash
npm run dev
```

### 4. Open in Browser

Go to: **http://localhost:3000**

You should see the GAME GRAB homepage! 🎉

---

## Project Structure

```
game-grab/
├── app/
│   ├── page.tsx              # Homepage
│   ├── browse/page.tsx       # Browse tickets page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── docs/
│   └── prd.md                # Product requirements
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind settings
└── README.md                 # Project overview
```

---

## Making Changes

### Edit the Homepage

1. Open `app/page.tsx`
2. Change any text
3. Save → See changes instantly!

### Add a New Page

1. Create `app/sell/page.tsx`
2. Copy structure from `app/browse/page.tsx`
3. Navigate to `http://localhost:3000/sell`

### Change Colors

Edit `tailwind.config.js`:
```js
colors: {
  'uf-orange': '#YOUR_COLOR',
  'uf-blue': '#YOUR_COLOR',
}
```

---

## Deploying to Vercel (Free!)

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Select `game-grab` repository
5. Click "Deploy"

**Done!** Your site is live in ~2 minutes.

---

## Common Issues

### "Command not found: npm"

**Fix**: Install Node.js from https://nodejs.org/

### "Port 3000 already in use"

**Fix**: Kill the process:
```bash
# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

### Tailwind styles not working

**Fix**: Restart the dev server:
```bash
# Stop server (Ctrl+C)
npm run dev
```

---

## Next Steps

1. ✅ Run locally
2. ✅ Make small changes
3. ✅ Deploy to Vercel
4. ✅ Share with friends!

**Want to add features?**
- Add a "Sell Ticket" form
- Create user profiles
- Add real authentication
- Connect to a database

---

## Questions?

- **GitHub Issues**: [github.com/potha1308/game-grab/issues](https://github.com/potha1308/game-grab/issues)
- **Email**: potha.yekula@example.com
- **Medium**: Read the full story at [@potha1308](https://medium.com/@potha1308)

---

**Happy Building! 🎟️**
