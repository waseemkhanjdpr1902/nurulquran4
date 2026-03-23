# NurulQuran — نور القرآن

> A beautiful, modern Quran web application with AI-powered study tools and Razorpay donation integration.

![NurulQuran Banner](https://via.placeholder.com/1200x400/0A0A0F/C49800?text=NurulQuran+%E2%80%94+%D9%86%D9%88%D8%B1+%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86)

## ✨ Features

- 🌙 **Stunning Dark UI** — Luxury editorial design with gold accents and glassmorphism
- 📖 **114 Surahs** — Full Quran with Arabic text, transliteration, and translations
- 🤖 **AI Quranic Guide** — Claude-powered assistant for tafsir, explanations, and study
- 💳 **Razorpay Donations** — Integrated payment gateway for Sadaqah Jariyah
- 🔍 **Smart Search** — Search by Surah name, number, or translation
- 🎵 **Audio Recitation** — Beautiful recitations with multiple reciters
- 📱 **Fully Responsive** — Optimized for mobile, tablet, laptop, and desktop
- 🌐 **SEO Optimized** — Structured metadata, Open Graph, Twitter Cards, hreflang
- ⚡ **Next.js 14** — App Router, SSG, ISR, and Server Components

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Razorpay account (for payments)
- Anthropic API key (for AI chat)

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/nurulquran.git
cd nurulquran
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
# Anthropic Claude AI
ANTHROPIC_API_KEY=sk-ant-...

# Razorpay (get from dashboard.razorpay.com)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=your_secret_here

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🔑 API Keys Setup

### Anthropic API (AI Chat)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. Add to `ANTHROPIC_API_KEY` in `.env.local`

### Razorpay (Payments)
1. Sign up at [razorpay.com](https://razorpay.com)
2. Go to Settings → API Keys
3. Generate Test/Live Key
4. Add `Key ID` → `NEXT_PUBLIC_RAZORPAY_KEY_ID`
5. Add `Key Secret` → `RAZORPAY_KEY_SECRET`

> **Note:** Use `rzp_test_` prefix keys for testing. Switch to `rzp_live_` for production.

---

## 📦 Deployment on Vercel

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/nurulquran)

### Option 2: Manual Deploy

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "feat: Initial NurulQuran release"
git remote add origin https://github.com/yourusername/nurulquran.git
git push -u origin main
```

2. **Import to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Framework: **Next.js** (auto-detected)

3. **Add Environment Variables in Vercel:**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.example`
   - **Never commit `.env.local`!**

4. **Deploy** — Vercel builds and deploys automatically on every push.

---

## 🚀 GitHub Setup

```bash
# Initialize repository
git init
git add .
git commit -m "feat: NurulQuran - Beautiful Quran platform with AI & payments"

# Create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/nurulquran.git
git branch -M main
git push -u origin main
```

---

## 🗂️ Project Structure

```
nurulquran/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with fonts & metadata
│   │   ├── page.tsx            # Homepage
│   │   ├── not-found.tsx       # 404 page
│   │   ├── globals.css         # Global styles
│   │   ├── api/
│   │   │   ├── chat/route.ts   # 🤖 Anthropic Claude API
│   │   │   └── payment/route.ts # 💳 Razorpay payment & verification
│   │   └── surah/
│   │       └── [slug]/page.tsx # Individual Surah pages
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky navigation
│   │   ├── HeroSection.tsx     # Landing hero
│   │   ├── StatsBar.tsx        # Stats counter bar
│   │   ├── FeaturedVerse.tsx   # Rotating verse showcase
│   │   ├── SurahGrid.tsx       # Filterable surah cards
│   │   ├── AIAssistant.tsx     # Claude AI chat interface
│   │   ├── DonationSection.tsx # Razorpay donation form
│   │   └── Footer.tsx          # Site footer
│   └── lib/
│       └── quran-data.ts       # Surah metadata & verse data
├── public/                     # Static assets
├── .env.example                # Environment variable template
├── .gitignore
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json                 # Vercel deployment config
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--ink` | `#0A0A0F` | Background |
| `--parchment` | `#FAF8F2` | Primary text |
| `--gold` | `#C49800` | Accents, CTAs |
| `--emerald` | `#12B26E` | Success, Madinah |
| `--lapis` | `#2B60FF` | AI elements |

**Fonts:** Playfair Display (headings) + Source Sans 3 (body) + Amiri (Arabic)

---

## 🔒 Security

- API keys stored server-side only (never exposed to client)
- Payment signature verification with HMAC-SHA256
- Input sanitization on all API routes
- Security headers via `vercel.json`

---

## 📄 License

MIT License — Free for personal and commercial use.

---

## 🤲 Sadaqah Jariyah

This project is dedicated as Sadaqah Jariyah. If you use it, please make du'a for all who contributed. May Allah accept from all of us. آمين

---

*"And We have certainly made the Quran easy for remembrance, so is there any who will remember?" — Al-Qamar (54:17)*
