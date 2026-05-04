# TechVeda Solutions — Website

Premium software development company website built with **Next.js 14 (App Router)**, **TypeScript**, and **CSS Modules**.

---

## 📁 Folder Structure

```
techveda-solutions/
│
├── app/
│   ├── globals.css          # Design tokens, resets, animations, utilities
│   ├── layout.tsx           # Root layout + SEO metadata
│   └── page.tsx             # Homepage — composes all sections
│
├── components/
│   ├── ui/                  # Reusable atomic components
│   │   ├── Button.tsx       # Primary / Ghost / White variants
│   │   ├── Button.module.css
│   │   ├── Pill.tsx         # Badge/pill label
│   │   ├── Pill.module.css
│   │   ├── SectionHeader.tsx  # Pill + Title + Subtitle block
│   │   ├── SectionHeader.module.css
│   │   ├── Loader.tsx       # Page load animation
│   │   └── Loader.module.css
│   │
│   ├── layout/              # Persistent layout components
│   │   ├── Navbar.tsx       # Sticky nav + mobile menu
│   │   ├── Navbar.module.css
│   │   ├── Footer.tsx       # CTA banner + links + bottom bar
│   │   └── Footer.module.css
│   │
│   └── sections/            # Page sections (one file per section)
│       ├── Hero.tsx / .module.css
│       ├── About.tsx / .module.css
│       ├── Services.tsx / .module.css
│       ├── Portfolio.tsx / .module.css
│       ├── WhyUs.tsx / .module.css
│       ├── Process.tsx / .module.css
│       ├── Testimonials.tsx / .module.css
│       ├── TechStack.tsx / .module.css
│       └── Contact.tsx / .module.css
│
├── data/                    # Static content — edit here, nowhere else
│   ├── services.ts
│   ├── portfolio.ts
│   ├── testimonials.ts
│   ├── whyus.ts
│   ├── techstack.ts
│   └── process.ts
│
├── types/
│   └── index.ts             # All shared TypeScript interfaces
│
├── styles/
│   └── variables.css        # Design token documentation / reference
│
├── public/                  # Static assets (images, icons, fonts)
│
├── next.config.mjs
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Build for production

```bash
npm run build
npm start
```

---

## ✏️ How to Edit Content

All site content is separated from components. Edit only the files in `/data/`:

| File | Controls |
|---|---|
| `data/services.ts` | Service cards (icon, title, desc, tags) |
| `data/portfolio.ts` | Project cards (emoji, title, desc, chip) |
| `data/testimonials.ts` | Client reviews |
| `data/whyus.ts` | "Why Choose Us" grid items |
| `data/techstack.ts` | Tech chip rows |
| `data/process.ts` | Process steps |

---

## 🎨 Design System

### Color Tokens (in `app/globals.css`)

| Token | Value | Usage |
|---|---|---|
| `--blue` | `#2563EB` | Primary CTA, links |
| `--violet` | `#7C3AED` | Gradient end, accents |
| `--text` | `#0F1629` | Body text |
| `--text-2` | `#3D4A6B` | Secondary text |
| `--muted` | `#7A8BA8` | Placeholders, captions |
| `--bg` | `#F5F7FF` | Page background |
| `--bg-white` | `#FFFFFF` | Card/section backgrounds |

### Reusable Components

```tsx
// Button — three variants, three sizes
<Button variant="primary" size="lg" onClick={fn}>Click me</Button>
<Button variant="ghost"   size="md">Outline</Button>
<Button variant="white"   size="sm" fullWidth>Full width</Button>

// Pill badge
<Pill>🇮🇳 Label text</Pill>

// Section header
<SectionHeader
  pill="Section Label"
  title={<>Main <span className="grad-text">Heading</span></>}
  subtitle="Optional supporting text below the heading."
/>
```

---

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules + CSS Custom Properties
- **Fonts**: Plus Jakarta Sans (headings) + Outfit (body) via Google Fonts
- **Deployment**: Vercel (recommended)

---

## 🌐 Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments on push.

---

## 📝 Adding a New Section

1. Create `components/sections/MySection.tsx`
2. Create `components/sections/MySection.module.css`
3. Add data to `/data/mySection.ts` if needed
4. Add types to `types/index.ts`
5. Import and add `<MySection />` to `app/page.tsx`

---

Made with ❤️ in Ahmedabad, India · TechVeda Solutions
