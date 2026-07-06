// Profil & kontak terpusat — data asli Alfian Maulana (dari CV).

export const profile = {
  name: 'Alfian Maulana',
  role: 'Fullstack Developer',
  initials: 'a',
  tagline:
    '6+ tahun membangun aplikasi web fullstack — dari sistem internal enterprise sampai e-commerce.',
  location: 'Karawang, Indonesia',
  email: 'Alfianmaulana1411@gmail.com',
  phone: '+62 896-0751-1877',
  resumeUrl: '/alfian-maulana-cv.pdf', // opsional: taruh PDF di /public
  socials: {
    linkedin: 'https://www.linkedin.com/in/alfianm',
    whatsapp: 'https://wa.me/6289607511877',
  },
  /**
   * Endpoint form service eksternal (Formspree). Ganti dengan form ID milikmu,
   * atau set VITE_FORMSPREE_ENDPOINT di .env. Tanpa backend custom (sesuai PRD 2.2).
   */
  formEndpoint:
    (import.meta.env?.VITE_FORMSPREE_ENDPOINT as string | undefined) ??
    'https://formspree.io/f/your-form-id',
} as const

export const navItems = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const
