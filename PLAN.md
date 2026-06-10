# Photogrid — Project Plan

Personal modern photography portfolio. GSAP animations, Tailwind v4 theme tokens, Cloudinary image hosting, Turso database.

---

## 1. Tech Stack

| Layer | Technology |
|---|---|
| Framework | **SvelteKit 2** (Svelte 5 runes) |
| Styling | **Tailwind CSS v4** with `@theme` CSS tokens |
| Animation | **GSAP 3** + ScrollTrigger plugin |
| Database | **Turso** (edge SQLite) |
| ORM | **Drizzle ORM** (type-safe, lightweight) |
| Image CDN | **Cloudinary** (Node SDK, server-side upload) |
| Auth | **Env password** + iron-session cookie |
| Deployment | **Vercel** (serverless) |
| Package manager | **Bun** |

---

## 2. Database Schema (Turso via Drizzle)

```
categories                      photos
──────────────────────          ─────────────────────────────────
id          text   PK ────┐    id              text   PK
name        text   UNIQUE │    title           text
slug        text   UNIQUE │    description     text
                          │    cloudinary_id   text   UNIQUE
                          │    cloudinary_url  text
                          │    secure_url      text
                          │    width           integer
                          │    height          integer
                          │    format          text
                          │    alt_text        text
                          └─── category_id     text   FK
                               tags            text   (JSON)
                               featured        integer (0/1)
                               sort_order      integer
                               taken_at        text
                               created_at      text
                               updated_at      text
                          ─────────────────────────────────

One-to-many: a category has many photos (photos.category_id → categories.id)
```

---

## 3. Route Map

```
/                          Home (Hero + featured gallery)
/gallery                   Gallery with category/tag filters
/gallery/[id]              Single photo detail + lightbox
/about                     About + contact
/admin                     Dashboard (protected)
/admin/upload              Upload to Cloudinary
/admin/edit/[id]           Edit photo metadata
/api/photos                GET all photos
/api/photos/[id]           GET/PATCH/DELETE single photo
/api/upload                POST upload (server-side Cloudinary)
/api/auth/login            POST login
/api/auth/logout           POST logout
```

---

## 4. Theme System

Design tokens via Tailwind v4 `@theme` directive in `src/routes/layout.css`:

- **Colors:** brand palette, surface tones, text hierarchy
- **Typography:** serif heading font + sans-serif body
- **Spacing:** fluid section spacing via `clamp()`
- **Dark/light:** token-based, toggleable

---

## 5. GSAP Animation Plan

| Location | Animation | GSAP Features |
|---|---|---|
| Hero section | Staggered text + image reveal on load | `gsap.from()` with stagger |
| Gallery grid | Scroll-triggered staggered reveals | ScrollTrigger + batch |
| Photo cards | Hover: subtle scale + shadow lift | `gsap.to()` on hover |
| Page transitions | Fade/scale between route changes | `onNavigate` + timeline |
| Lightbox | Scale-up from thumbnail position | FLIP animation |
| Filter toggle | Cards animate out/in on filter change | `gsap.to()` stagger |

GSAP initialized in `onMount`, cleaned up in `onDestroy`. ScrollTrigger registered in a shared utility module.

---

## 6. Component Inventory

```
src/lib/components/
├── layout/
│   ├── Header.svelte          (sticky nav, GSAP scroll shrink)
│   ├── Footer.svelte
│   └── MobileMenu.svelte
├── gallery/
│   ├── GalleryGrid.svelte     (responsive masonry/grid)
│   ├── PhotoCard.svelte       (thumb + hover overlay)
│   ├── GalleryFilter.svelte   (category/tag pills)
│   └── Lightbox.svelte        (fullscreen viewer with nav)
├── home/
│   ├── HeroSection.svelte     (full-screen intro)
│   └── FeaturedGrid.svelte    (featured photos row)
├── about/
│   ├── Bio.svelte
│   └── ContactForm.svelte
├── admin/
│   ├── UploadForm.svelte      (file input + metadata fields)
│   ├── ImagePreview.svelte    (live preview before upload)
│   ├── PhotoList.svelte       (admin table with actions)
│   ├── PhotoEditor.svelte     (edit metadata form)
│   └── SortableList.svelte    (drag-to-reorder)
├── ui/
│   ├── Button.svelte
│   ├── Modal.svelte
│   ├── Input.svelte
│   └── Spinner.svelte
```

---

## 7. Server-Side Modules

```
src/lib/server/
├── db/
│   ├── index.ts               (Turso client + Drizzle instance)
│   ├── schema.ts              (Drizzle schema definition)
│   ├── queries.ts             (CRUD helper functions)
│   └── migrations/            (generated SQL migrations)
├── cloudinary.ts              (Cloudinary config + upload helper)
├── auth.ts                    (Session create/verify, password check)
└── types.ts                   (Shared server types)
```

---

## 8. Dependencies to Add

```
bun add drizzle-orm @libsql/client
bun add -D drizzle-kit
bun add gsap
bun add cloudinary
bun add iron-session          (encrypted cookie sessions)
bun add zod                   (form validation)
```

---

## 9. Implementation Order

1. **Theme foundation** — `@theme` tokens, typography, color palette in `layout.css`
2. **Database setup** — Drizzle schema, Turso connection, migrations, seed data
3. **API layer** — CRUD endpoints for photos, upload endpoint for Cloudinary
4. **Auth system** — Login/logout API, cookie session, admin route guards
5. **Layout components** — Header, Footer, page shell with GSAP page transitions
6. **Home page** — HeroSection + FeaturedGrid with GSAP animations
7. **Gallery page** — GalleryGrid + GalleryFilter + GSAP scroll reveals
8. **Photo detail page** — Single photo view + Lightbox with FLIP animation
9. **About page** — Bio + contact with micro-animations
10. **Admin panel** — UploadForm, PhotoList, PhotoEditor
11. **Polish** — Loading states, error handling, 404 page, SEO meta tags

---

## 10. Environment Variables

See `.env.example` for the required variables:

- `TURSO_DATABASE_URL` — Turso database URL
- `TURSO_AUTH_TOKEN` — Turso auth token
- `CLOUDINARY_CLOUD_NAME` — Cloudinary cloud name
- `CLOUDINARY_API_KEY` — Cloudinary API key
- `CLOUDINARY_API_SECRET` — Cloudinary API secret
- `ADMIN_PASSWORD` — Admin panel password
- `SESSION_SECRET` — 32+ char random string for cookie encryption
- `PUBLIC_SITE_URL` — Public site URL (for SEO / OG)
