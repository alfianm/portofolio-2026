# PRD: Personal Portfolio Website — Bahrin (Fullstack Developer)
**Version:** 1.0
**Target Execution Environment:** Kiro IDE (AI Agent)
**Author:** Bahrin
**Date:** 2026-07-02

---

## Section 0: Agent Instruction Block (READ FIRST)

Instruksi ini WAJIB dipatuhi oleh AI agent (Kiro) sebelum mulai coding.

1. **Baca PRD ini secara utuh** sebelum menulis kode apa pun. Jangan mulai scaffold sebelum memahami Section 2 (Scope) dan Section 5 (Forbidden Features).
2. **Stack wajib:** TanStack Start + TanStack Router + TypeScript + Tailwind CSS + **shadcn/ui** sebagai basis komponen (headless, Radix-based, populer & battle-tested — lihat Section 4). Gunakan TanStack Query hanya jika ada data fetching client-side (misal form submission state) — untuk konten statis (project, skills), tetap pakai data file lokal, bukan query.
3. **Wajib ikuti prinsip design intentional** (lihat Section 4.1) sebelum membangun komponen visual apa pun — jangan pakai default shadcn mentah-mentah tanpa kustomisasi warna/tipografi/layout. Portfolio ini harus terasa personal, bukan template generik.
3. **Wajib ikuti prinsip design intentional** (lihat Section 4.1) sebelum membangun komponen visual apa pun — jangan pakai default shadcn mentah-mentah tanpa kustomisasi warna/tipografi/layout. Portfolio ini harus terasa personal, bukan template generik.
4. **Parallax adalah fitur inti**, bukan dekorasi tambahan. Setiap section besar (Hero, Featured Projects, About, Skills) harus punya parallax treatment sesuai spesifikasi Section 3.4. Jangan skip atau sederhanakan parallax hanya untuk mempercepat build — jika ada trade-off performa, laporkan ke user, jangan diam-diam dihapus.
5. **Jangan** memasang backend/database di iterasi pertama kecuali diminta eksplisit (lihat Section 2.2 — Contact Form pakai form service eksternal, bukan Go/Fiber backend).
6. **Setiap komponen baru** yang dibuat harus mengikuti sistem token desain (warna, tipografi, spacing) yang ditetapkan di Section 4.1 dan konsisten dark/light mode — jangan pakai warna/tipografi default shadcn tanpa kustomisasi.
7. **Struktur folder** harus modular per section (`/components/sections/Hero`, `/components/sections/Projects`, dst) — bukan satu file App.tsx raksasa.
8. **Setelah selesai satu section**, jalankan build (`npm run build`) untuk memastikan tidak ada error sebelum lanjut ke section berikutnya.
9. **Gunakan data placeholder terstruktur** (lihat Section 3.2 — Project Data Schema) supaya konten project mudah diisi ulang tanpa mengubah komponen.
10. Jika ada ambiguitas antara "terlihat keren" vs "performa/aksesibilitas", **prioritaskan performa & aksesibilitas**, lalu laporkan ke user.

---

## 1. Overview

### 1.1 Tujuan
Membangun personal portfolio website untuk Bahrin sebagai **Fullstack Developer**, dengan gaya visual **parallax scrolling** yang modern, cepat, dan mencerminkan kualitas kerja teknis Bahrin sendiri (portfolio = bukti kemampuan, bukan cuma daftar proyek).

### 1.2 Target Audience
- Recruiter / hiring manager (SaaS company, startup Indonesia/SEA)
- Calon klien freelance/kontrak (butuh fullstack developer)
- Komunitas developer (portfolio juga jadi personal branding)

### 1.3 Diferensiator
- Workflow PRD-first + AI-agent-driven development sebagai cerita unik (bukan cuma "saya bisa coding")
- Case study mendalam, bukan sekadar screenshot + tech badge

---

## 2. Scope

### 2.1 In-Scope (v1.0)
- Single-page portfolio (SPA) dengan smooth scroll + parallax
- Section: Hero, Featured Projects (3–5 project), Skills, About/Journey, Contact
- Dark/light mode toggle
- Responsive (mobile, tablet, desktop)
- Contact form terhubung ke form service eksternal (misal Formspree/Resend) — no custom backend
- SEO dasar (meta tags, OG image, sitemap)
- Deploy-ready untuk Vercel/Netlify

### 2.2 Out-of-Scope (v1.0)
- CMS/admin panel untuk edit konten (edit manual via data file dulu)
- Blog/artikel section
- Multi-language (ID/EN) — bisa jadi v2.0
- Backend custom (Go/Fiber) — kecuali nanti butuh analytics sendiri
- Animasi 3D berat (Three.js) — parallax cukup pakai CSS/JS scroll-based

---

## 3. Functional Requirements

### 3.1 Halaman & Navigasi
- Single page, navigasi via smooth-scroll anchor (Hero → Projects → Skills → About → Contact)
- Sticky nav bar yang berubah style saat scroll (transparent → solid)
- Progress indicator scroll (opsional, tapi disarankan — cocok dengan tema parallax)

### 3.2 Featured Projects — Data Schema
Gunakan struktur data terpisah dari komponen (`/data/projects.ts`):

```ts
interface Project {
  id: string;
  title: string;
  tagline: string;          // satu kalimat problem yang diselesaikan
  problem: string;          // paragraf: masalah yang diselesaikan
  approach: string;         // paragraf: pendekatan teknis / keputusan penting
  stack: string[];          // ["Go/Fiber", "React", "PostgreSQL", ...]
  image: string;            // path ke screenshot/mockup
  liveUrl?: string;
  repoUrl?: string;
  metrics?: string[];       // opsional: ["handle 10k+ records", "response <100ms"]
  featured: boolean;
}
```

Rekomendasi 3–5 project untuk v1.0 (silakan sesuaikan): **BugRadar**, **Nexus ERP**, **Ganpang**, **SiMAK**, atau **Klinik Pro** — pilih yang paling matang dan punya cerita teknis paling kuat (keputusan arsitektur, trade-off, dsb).

### 3.3 Case Study Detail (untuk 1–2 project unggulan)
- Gunakan TanStack Router route terpisah (`/projects/$projectId`) berisi: Problem → Approach → Key Decisions → Result. Ini lebih baik daripada modal karena punya URL sendiri (bisa di-share, SEO-friendly).
- Transisi dari card project ke detail page bisa tetap smooth (view transition / fade), bukan hard reload.
- Highlight keputusan teknis spesifik (contoh: "kenapa Flutter dipilih di atas React Native untuk FamilyTrack", "kenapa database-per-schema di Klinik Pro")

### 3.4 Parallax Specification
Ini bagian paling krusial — detail per section:

| Section | Parallax Treatment |
|---|---|
| **Hero** | Background layer (grid/gradient/pattern) bergerak lebih lambat dari foreground text saat scroll. Nama & tagline sedikit fade + translate saat mulai scroll turun. |
| **Featured Projects** | Tiap project card punya layer gambar yang bergerak dengan speed berbeda dari card container (multi-layer depth). Card muncul dengan scroll-triggered fade/slide-in (gunakan Intersection Observer, bukan library berat). |
| **Skills** | Icon/badge skill muncul dengan staggered animation saat section masuk viewport, background subtle parallax shift. |
| **About/Journey** | Timeline vertikal dengan garis progress yang "terisi" seiring scroll — efek parallax pada elemen dekoratif di kiri/kanan timeline. |
| **Contact** | Parallax minim/none — pastikan form tetap mudah diakses tanpa distraksi gerak. |

**Teknis implementasi:**
- Gunakan CSS `transform: translateY()` berbasis scroll position (via `useScroll` + `useTransform` dari **Framer Motion**, atau custom hook dengan `requestAnimationFrame` kalau ingin lebih ringan)
- **Wajib** hormati `prefers-reduced-motion` — matikan/kurangi parallax untuk user yang mengaktifkan setting ini (aksesibilitas)
- Parallax tidak boleh menyebabkan layout shift atau menghalangi keterbacaan teks
- Test performa di mobile — parallax berat sering nge-lag di HP low-end, pertimbangkan disable parallax kompleks di breakpoint mobile jika perlu

### 3.5 Skills Section
Kelompokkan per layer (bukan list datar):
- **Backend:** Go, Fiber, PostgreSQL, Redis
- **Frontend:** React, Vite, TypeScript, Tailwind, shadcn/ui
- **Cross-platform:** Tauri, Flutter
- **Tools/Workflow:** PRD-driven development, AI-agent orchestration (Codex, Claude Code)

### 3.6 About/Journey
- Narasi singkat: fokus ke SaaS untuk pasar Indonesia/SEA
- Sorot workflow khas: PRD → scaffold → AI agent execution
- Boleh timeline singkat perjalanan (tanpa perlu tanggal presisi kalau tidak nyaman displai)

### 3.7 Contact
- Form: nama, email, pesan → kirim via form service eksternal (Formspree/Resend/EmailJS — pilih salah satu, jangan bikin backend baru)
- Link sosial: GitHub, LinkedIn, Email langsung

---

## 4. Design System & Visual Direction

- **Basis komponen:** [shadcn/ui](https://ui.shadcn.com) — headless, dibangun di atas Radix UI + Tailwind CSS. Populer, accessible-by-default, dan mudah dikustomisasi tanpa terikat opini visual bawaan (cocok untuk personal branding yang distinctive).
- **Dark/light mode:** gunakan pendekatan CSS variable (`--background`, `--foreground`, dst) standar shadcn, dikustomisasi sesuai token warna Section 4.1 — bukan default zinc/slate shadcn.

### 4.1 Proses Design Intentional (WAJIB sebelum coding visual)

Agent harus melalui proses berikut sebelum menulis kode komponen — **jangan langsung pakai shadcn default look** (background abu netral, aksen default). Tujuannya: portfolio harus punya identitas visual yang jelas milik Bahrin, bukan terlihat seperti template shadcn generik.

**Langkah 1 — Brainstorm token system:**
- **Warna:** tentukan 4–6 hex value bernama (bukan sekadar "primary/secondary" generik) yang mencerminkan karakter Bahrin sebagai fullstack developer — bisa terinspirasi dari dunia terminal/code editor, arsitektur backend, atau estetika teknis lain yang relevan. **Hindari default AI-generated look** (cream + terracotta `#D97757`, atau near-black + acid-green, atau broadsheet hairline-rules) kecuali benar-benar dipilih secara sadar.
- **Tipografi:** minimal 2 role font — display face berkarakter (dipakai terbatas, misal di Hero/heading besar) + body face yang nyaman dibaca. Hindari kombinasi Inter-only atau default system font.
- **Layout:** deskripsikan konsep layout tiap section dalam 1 kalimat + ASCII wireframe sederhana sebelum coding.
- **Signature element:** satu elemen unik yang jadi ciri khas halaman ini (bisa berupa treatment parallax tertentu, cara menampilkan project card, atau motif visual yang konsisten muncul).

**Langkah 2 — Review sebelum build:**
- Cek ulang: apakah token system ini terasa spesifik untuk Bahrin (fullstack dev, fokus SaaS Indonesia/SEA, workflow PRD-driven), atau hanya jawaban generik yang bisa dipakai brief lain? Revisi bagian yang generik.

**Langkah 3 — Build & self-critique:**
- Implementasikan sesuai rencana yang sudah direvisi.
- Pastikan quality floor terpenuhi: responsive sampai mobile, keyboard focus terlihat jelas, `prefers-reduced-motion` dihormati.
- Motion/parallax dipakai secara disengaja (lihat Section 3.4) — bukan efek acak di semua elemen.

### 4.2 Ringkasan Prinsip
- **Motion feel:** smooth, subtle, tidak berlebihan — parallax harus terasa "premium", bukan norak.
- Struktur (numbering, divider, label) hanya dipakai kalau memang merepresentasikan sesuatu yang nyata (misal timeline di About benar-benar kronologis) — bukan dekorasi angka 01/02/03 tanpa makna.
- Copy/teks di setiap section ditulis spesifik dan personal, bukan filler generik ("Passionate developer who loves coding" ❌).

---

## 5. Forbidden Features (v1.0)

Agent **DILARANG** menambahkan hal berikut tanpa konfirmasi eksplisit dari user:
- ❌ Backend custom / database (Go/Fiber + PostgreSQL) untuk contact form
- ❌ CMS atau admin dashboard
- ❌ Library animasi berat (GSAP ScrollTrigger premium, Three.js) — cukup Framer Motion atau CSS/JS native
- ❌ Multi-language switcher
- ❌ Blog/CMS system
- ❌ Third-party UI library selain shadcn/ui (jangan campur dengan MUI, Chakra, Ant Design, dll)
- ❌ Autoplay audio/video

---

## 6. Non-Functional Requirements

- **Performance:** Lighthouse score target ≥ 90 (Performance, Accessibility, Best Practices, SEO)
- **Accessibility:** hormati `prefers-reduced-motion`, kontras warna WCAG AA minimum, keyboard navigable
- **Responsive:** breakpoint mobile (< 640px), tablet (640–1024px), desktop (> 1024px) — parallax disederhanakan di mobile jika perlu untuk performa
- **SEO:** meta title/description, Open Graph image, favicon, sitemap.xml dasar
- **Load time:** target First Contentful Paint < 1.5s di koneksi 4G

---

## 7. Tech Stack Summary

| Layer | Teknologi |
|---|---|
| Framework | TanStack Start (React + Vite di bawahnya) + TypeScript |
| Routing | TanStack Router (file-based routing, meski single-page — anchor section tetap 1 route utama, route terpisah opsional untuk case study detail) |
| Data/State | TanStack Query (hanya untuk client-side state seperti form submission; konten statis tetap dari data file lokal, bukan fetch) |
| Styling | Tailwind CSS + shadcn/ui |
| Animasi/Parallax | Framer Motion (atau custom scroll hook) |
| Form | Formspree / Resend / EmailJS (pilih salah satu) |
| Deploy | Vercel atau Netlify (TanStack Start support SSR — bisa deploy sebagai SSR atau static export, lihat Section 6.1) |

### 7.1 Catatan Deploy TanStack Start
TanStack Start mendukung SSR dan static prerendering. Untuk portfolio ini, **static prerendering** lebih disarankan (lebih cepat, lebih murah, tidak butuh server runtime) kecuali ke depan ada kebutuhan SSR dinamis. Agent perlu konfirmasi ke user sebelum memilih mode SSR penuh.

---

## 8. Folder Structure (rekomendasi)

```
/src
  /routes                 (TanStack Router file-based routes)
    __root.tsx             (root layout: Navbar, Footer, ThemeProvider)
    index.tsx               (single-page utama: render semua section)
    projects.$projectId.tsx (opsional: route detail case study per project)
  /components
    /sections
      Hero/
      FeaturedProjects/
      Skills/
      About/
      Contact/
    /ui          (dari shadcn/ui, dikustomisasi sesuai token Section 4.1)
    /shared      (Navbar, Footer, ThemeToggle)
  /data
    projects.ts
    skills.ts
  /hooks
    useParallax.ts
    useScrollProgress.ts
  /styles
  router.tsx               (TanStack Router instance)
  main.tsx
```

---

## 9. Completion Checklist

- [ ] Semua 5 section (Hero, Projects, Skills, About, Contact) selesai dan responsive
- [ ] Token desain (warna, tipografi) sudah dikustomisasi — bukan default shadcn zinc/slate mentah
- [ ] Parallax berjalan smooth di desktop, degrade dengan baik di mobile
- [ ] `prefers-reduced-motion` dihormati
- [ ] Dark/light mode berfungsi di semua section
- [ ] Minimal 3 project ditampilkan dengan data schema lengkap
- [ ] 1–2 case study detail tersedia
- [ ] Contact form terkirim ke email (test end-to-end)
- [ ] Lighthouse score ≥ 90 di semua kategori
- [ ] `npm run build` sukses tanpa error/warning kritis
- [ ] Meta tags & OG image terpasang
- [ ] Tested di Chrome, Safari (mobile), dan minimal 1 browser lain

---

## 10. Open Questions (untuk didiskusikan sebelum/selama build)

1. Project mana yang final dipilih jadi 3–5 Featured Projects?
2. Screenshot/mockup project sudah tersedia atau perlu dibuat dulu?
3. Domain sudah ada, atau masih pakai subdomain Vercel/Netlify dulu?
4. Apakah CV/resume PDF perlu di-embed atau cukup link download?
