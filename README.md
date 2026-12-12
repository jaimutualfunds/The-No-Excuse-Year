# The No Excuses Year — eBook Sales Landing Page

Next.js (App Router, TypeScript, Tailwind CSS) sales landing page for **The No Excuses Year** PDF eBook (`https://jaiservices.store`).

## Features

- **Sales Landing Page**: Hero, Pain Points, Book Intro, 12 Chapters, 7-Part Chapter Anatomy, 12-Month Roadmap, Commitment Contract & 30-Day Habit Tracker previews, Target Audience, Interactive Page Previews, 5-Star Reader Testimonials, Purchase Section, 10-Item FAQ, Final CTA, and Legal Footer.
- **GSAP + ScrollTrigger Motion Engine**:
  - Flying-in section & staggered card reveals with 3D perspective.
  - Scroll-linked persistent 3D hardcover eBook mockup.
  - Respects `prefers-reduced-motion: reduce` and uses lighter animations on mobile.
- **Standalone CTA Buttons**: All **GET THIS EBOOK** buttons in `src/components/CtaButton.tsx` are clean `<button type="button">` elements with no checkout links attached, ready for you to connect your own payment link or gateway later.

---

## 1. Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

---

## 2. Connecting Your Payment / Checkout Links Later

All **GET THIS EBOOK** CTA buttons are rendered by one shared component:

```text
src/components/CtaButton.tsx
```

When you are ready to connect Razorpay, Cosmofeed, Gumroad, Topmate, or a custom checkout URL, update `CtaButton.tsx` (for example, wrap or replace the `<button>` with an `<a href="YOUR_CHECKOUT_URL">` or attach an `onClick` handler).

---

## 3. Changing the eBook Price & Currency

Update these variables in `.env.local` (or your Hostinger environment variables):

```env
PRODUCT_PRICE=499
PRODUCT_CURRENCY=INR
```

---

## 4. Deploying on Hostinger Domain (`jaiservices.store`)

### Option A: Hostinger Node.js Hosting / VPS
1. Upload or `git clone` this project to your Hostinger app directory or VPS.
2. Copy `.env.production.example` to `.env`.
3. Build and start:
   ```bash
   npm install
   npm run build
   npm run start
   ```
4. Point `jaiservices.store` and `www.jaiservices.store` to the Node.js server with HTTPS SSL enabled.

### Option B: Static Export (Hostinger Shared Web Hosting)
Since no server-side payment API routes are active right now, if you want to upload static HTML/CSS/JS directly to Hostinger's `public_html` folder:
1. Set `output: "export"` in `next.config.ts` (and remove `export const dynamic = "force-dynamic";` in `src/app/page.tsx`).
2. Run `npm run build` — Next.js will generate the static site inside `out/`.
3. Upload the contents of `out/` into `public_html` on Hostinger.
