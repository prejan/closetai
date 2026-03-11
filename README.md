# ✦ CLOSET AI – Your Personal AI Stylist

AI-powered wardrobe styling platform with digital wardrobe, outfit generator, AI chat stylist, outfit planner, and analytics.

---

## 📁 Project Structure

```
closet-ai/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx        ← React entry point
│   └── App.jsx         ← Full app (all pages & components)
├── index.html          ← HTML shell
├── package.json
├── vite.config.js
├── vercel.json         ← Vercel config
└── netlify.toml        ← Netlify config
```

---

## 🚀 Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser at http://localhost:5173
```

---

## ☁️ Deploy to Vercel (Recommended — Free)

### Option A: Via CLI
```bash
npm install -g vercel
vercel
```
Follow prompts → your site is live in ~60 seconds.

### Option B: Via GitHub
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project
3. Import your repo
4. Vercel auto-detects Vite → click Deploy
5. Live URL given instantly ✓

---

## 🌐 Deploy to Netlify (Free)

### Option A: Drag & Drop (Easiest)
```bash
npm run build        # creates /dist folder
```
Then drag the `dist/` folder to https://app.netlify.com/drop

### Option B: Via CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## 📦 Build for Production

```bash
npm run build
# Output → /dist folder (upload this anywhere)
```

---

## 🌟 Features

- 🏠 Landing Page with hero & marquee
- 📦 Digital Wardrobe (12 items, filterable grid)
- ✨ AI Outfit Generator (occasions, scores, gap analysis)
- 💬 ARIA AI Stylist Chat
- 📅 Outfit Planner Calendar
- 📊 Wardrobe Analytics
- 📸 Upload Clothes (drag & drop + AI tagging sim)
- ⚙️ Profile Settings (body type, skin tone, style)

---

## 🎨 Tech Stack

- React 18
- Vite 5
- Google Fonts (Cormorant Garamond + Syne + DM Sans)
- Pure CSS animations (no Tailwind needed)
- Zero external UI libraries
