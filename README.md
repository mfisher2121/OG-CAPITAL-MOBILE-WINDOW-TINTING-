# OG Capital Mobile Window Tinting & Removal

A premium Next.js 14 website for OG Capital — the DMV's most trusted mobile window tinting expert since 2006.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## 📦 Deploy to Vercel

### Option 1: GitHub + Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - OG Capital website"
   git remote add origin https://github.com/mfisher2121/CAPITAL-MOBILE-WINDOW-TINT-REMOVAL.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 🎨 Customization

### Brand Colors (tailwind.config.js)
```javascript
colors: {
  brand: {
    blue: '#009CFF',    // Primary accent
    navy: '#0046B3',    // Secondary accent
    dark: '#0A0A0F',    // Background
    charcoal: '#1C1C1C', // Cards
    silver: '#C0C0C0',  // Text accent
    gold: '#D4AF37',    // Highlight
  }
}
```

### Contact Information
Update the phone number and email in:
- `app/layout.tsx` (schema markup)
- `components/Header.tsx`
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Logo
Replace `/public/images/logo.png` with your logo file.

## 📁 Project Structure

```
og-capital-tint/
├── app/
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # The OG Story
│   ├── automotive/page.tsx
│   ├── residential/page.tsx
│   ├── commercial/page.tsx
│   ├── gallery/page.tsx
│   ├── contact/page.tsx
│   ├── layout.tsx         # Root layout with SEO
│   └── globals.css        # Global styles
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ServiceCard.tsx
│   ├── CTA.tsx
│   └── Testimonial.tsx
├── public/
│   └── images/
│       └── logo.png
├── tailwind.config.js
├── package.json
└── README.md
```

## 🔧 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Fonts:** Bebas Neue, Poppins, Lato
- **Deployment:** Vercel

## 📝 SEO Features

- ✅ Meta tags & OpenGraph
- ✅ JSON-LD Schema (LocalBusiness)
- ✅ Semantic HTML structure
- ✅ Mobile-first responsive design
- ✅ Fast loading with Next.js optimization

## 📞 Business Info

**OG Capital Mobile Window Tinting & Removal**
- Phone: (202) 977-7483
- Email: info@ogcapitaltint.com
- Service Area: Washington DC, Maryland, Virginia
- Available: 24/7

---

Built with ❤️ for the DMV's OG tint master.
