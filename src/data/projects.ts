// Data proyek Alfian Maulana (dari CV).
// Featured = proyek internal enterprise di PLN Indonesia Power (paling matang & terbaru).
// otherProjects = pengalaman klien di PT Majapahit Teknologi Indonesia & PT Kadetech Media Nasional.

export interface CaseStudyBlock {
  heading: string
  body: string
}

export interface Project {
  id: string
  title: string
  tagline: string
  problem: string
  approach: string
  stack: string[]
  image: string
  liveUrl?: string
  repoUrl?: string
  metrics?: string[]
  featured: boolean
  accent: 'signal' | 'flux' | 'ember'
  year: string
  role: string
  caseStudy?: {
    keyDecisions: CaseStudyBlock[]
    result: string
  }
}

export interface OtherProject {
  name: string
  org: string
  period: string
  stack: string[]
  summary: string
}

export const projects: Project[] = [
  {
    id: 'ctr',
    title: 'CTR — Compliance to Regulation',
    tagline: 'Digitalisasi kepatuhan regulasi dengan workflow approval bertingkat & tanda tangan digital.',
    problem:
      'Pengajuan dan pemantauan kepatuhan regulasi di perusahaan besar melewati banyak tahap persetujuan, revisi, dan dokumen. Bila manual, prosesnya lambat, sulit dilacak, dan dokumen mudah tercecer.',
    approach:
      'Aplikasi internal berbasis Laravel + Filament + Livewire: pengajuan kepatuhan, workflow approval bertingkat, revisi dan histori proses yang tercatat, notifikasi email otomatis, ekspor data, pembuatan dokumen PDF, dan tanda tangan digital langsung di dalam alur.',
    stack: ['Laravel', 'Filament', 'Livewire', 'Tailwind CSS', 'PHP'],
    image: '/projects/ctr.svg',
    metrics: ['Workflow approval bertingkat', 'Tanda tangan digital', 'Ekspor PDF + histori proses'],
    featured: true,
    accent: 'signal',
    year: '2023–2026',
    role: 'PLN Indonesia Power',
    caseStudy: {
      keyDecisions: [
        {
          heading: 'Filament sebagai fondasi panel internal',
          body: 'Filament dipilih agar pembuatan CRUD, form kompleks, dan tabel konsisten dan cepat. Dengan begitu energi difokuskan ke logika kepatuhan & approval, bukan boilerplate UI.',
        },
        {
          heading: 'Approval bertingkat + histori yang terekam',
          body: 'Setiap pengajuan melewati beberapa level persetujuan. Tiap aksi (approve, revisi, tolak) disimpan sebagai histori sehingga jejak audit jelas dan status selalu bisa ditelusuri.',
        },
        {
          heading: 'Tanda tangan digital & ekspor PDF',
          body: 'Dokumen final ditandatangani secara digital lalu diekspor ke PDF — menggantikan proses cetak → tanda tangan → scan yang lambat dan rawan hilang.',
        },
      ],
      result:
        'Pengajuan kepatuhan jadi terpusat, terlacak, dan cepat: dari input sampai dokumen bertanda tangan, semuanya dalam satu sistem.',
    },
  },
  {
    id: 'innovation-ip',
    title: 'INNOVATION IP — Innovation Management System',
    tagline: 'Platform manajemen inovasi karyawan: dari ide, campaign, penjurian, sampai katalog.',
    problem:
      'Program inovasi karyawan menghasilkan banyak ide, campaign, dan event penilaian. Tanpa sistem, pengelolaan ide, penjurian, dan pelaporan berantakan serta sulit diukur.',
    approach:
      'Innovation Management System memakai Laravel, Livewire, Filament Admin, Tailwind CSS, dan Oracle Database. Mendukung pengelolaan ide & inovasi, campaign/challenge, workflow approval, katalog inovasi, event FKI/PROFKI, penilaian juri, dan reporting — dengan form multi-step, upload dokumen/gambar, manajemen tim inovasi, referensi ide/manual, serta integrasi autentikasi LDAP/Active Directory.',
    stack: ['Laravel', 'Livewire', 'Filament', 'Tailwind CSS', 'Oracle'],
    image: '/projects/innovation-ip.svg',
    metrics: ['Integrasi LDAP/Active Directory', 'Form multi-step + upload dokumen', 'Penjurian & reporting'],
    featured: true,
    accent: 'flux',
    year: '2023–2026',
    role: 'PLN Indonesia Power',
    caseStudy: {
      keyDecisions: [
        {
          heading: 'Login lewat LDAP/Active Directory',
          body: 'Karyawan masuk memakai akun korporat yang sudah ada — tidak perlu kelola password terpisah, dan hak akses mengikuti direktori perusahaan. Mengurangi friksi onboarding dan risiko keamanan.',
        },
        {
          heading: 'Dibangun di atas Oracle Database',
          body: 'Menyesuaikan standar data enterprise PLN Indonesia Power. Aplikasi dirancang bekerja di atas Oracle, bukan sekadar default MySQL — termasuk penyesuaian query dan tipe data.',
        },
        {
          heading: 'Form multi-step & manajemen tim inovasi',
          body: 'Pengajuan ide dipecah menjadi beberapa langkah agar tidak membebani user, dilengkapi upload dokumen/gambar, manajemen tim, serta referensi ide/manual untuk memandu peserta.',
        },
      ],
      result:
        'Satu tempat untuk seluruh siklus inovasi — dari pengumpulan ide, campaign, penjurian, sampai katalog — yang bisa diaudit dan dilaporkan.',
    },
  },
  {
    id: 'liquid',
    title: 'LIQUID — Leadership Quality Improvement & Development',
    tagline: 'Evaluasi kepemimpinan berbasis feedback karyawan & analisis sentimen.',
    problem:
      'Feedback karyawan terhadap leader sering tersebar dan sulit ditindaklanjuti secara terukur, sehingga evaluasi kepemimpinan jadi subjektif.',
    approach:
      'Aplikasi web Laravel + Filament untuk mengelola feedback karyawan terhadap leader, monitoring responden, analisis kategori/sentimen feedback, sampai pembuatan Smart Plan sebagai tindak lanjut evaluasi kepemimpinan.',
    stack: ['Laravel', 'Filament', 'Livewire', 'Tailwind CSS'],
    image: '/projects/liquid.svg',
    metrics: ['Analisis kategori & sentimen', 'Monitoring responden', 'Smart Plan tindak lanjut'],
    featured: true,
    accent: 'ember',
    year: '2023–2026',
    role: 'PLN Indonesia Power',
  },
  {
    id: 'tjsl',
    title: 'TJSL — Tanggung Jawab Sosial & Lingkungan',
    tagline: 'Sistem informasi CSR: perencanaan program, realisasi, invoice, sampai dashboard anggaran.',
    problem:
      'Program CSR/TJSL mencakup banyak pilar, lokasi, dan anggaran yang harus direncanakan, direalisasi, dan dilaporkan secara rapi dan akuntabel.',
    approach:
      'Sistem berbasis web (Laravel + Filament) dengan modul perencanaan program, workflow approval bertingkat, realisasi kegiatan, pengelolaan invoice, ekspor laporan, dashboard monitoring anggaran, serta manajemen master data seperti program induk, pilar, TPB/SDGs, unit, lokasi, dan lembaga pemohon.',
    stack: ['Laravel', 'Filament', 'Livewire', 'Tailwind CSS'],
    image: '/projects/tjsl.svg',
    metrics: ['Dashboard monitoring anggaran', 'Workflow approval bertingkat', 'Master data TPB/SDGs'],
    featured: true,
    accent: 'signal',
    year: '2023–2026',
    role: 'PLN Indonesia Power',
  },
  {
    id: 'tor-kak',
    title: 'TOR/KAK Pengadaan',
    tagline: 'Digitalisasi pembuatan & approval dokumen TOR/KAK pengadaan dengan ekspor PDF/DOCX.',
    problem:
      'Pembuatan dan persetujuan dokumen TOR/KAK pengadaan yang manual memakan waktu, sulit distandarkan, dan menyulitkan pelacakan versi.',
    approach:
      'Aplikasi internal Laravel + Filament untuk pembuatan, review, approval, tanda tangan digital, serta ekspor dokumen TOR/KAK pengadaan ke format PDF dan DOCX.',
    stack: ['Laravel', 'Filament', 'Livewire', 'PHP'],
    image: '/projects/tor-kak.svg',
    metrics: ['Ekspor PDF & DOCX', 'Tanda tangan digital', 'Review & approval terpusat'],
    featured: true,
    accent: 'flux',
    year: '2023–2026',
    role: 'PLN Indonesia Power',
  },
]

/** Pengalaman proyek klien (PT Majapahit Teknologi Indonesia & PT Kadetech Media Nasional). */
export const otherProjects: OtherProject[] = [
  {
    name: 'Bisma + E-commerce Furnitur',
    org: 'PT Bintang Klender Mandiri',
    period: '2020',
    stack: ['Laravel', 'WooCommerce', 'Ionic'],
    summary: 'Bisnis management + e-commerce furnitur: fitur barang bagus/rusak, payment gateway, dan revamp halaman checkout.',
  },
  {
    name: 'Akebono Supplier Portal',
    org: 'PT Akebono Brake Astra Indonesia',
    period: '2021',
    stack: ['Laravel'],
    summary: 'Portal supplier untuk cetak packing slip & barcode dan menambah line PO. Migrasi dari PHP native ke Laravel.',
  },
  {
    name: 'Honda Power ID',
    org: 'PT Honda Power Products Indonesia',
    period: '2021',
    stack: ['Laravel', 'MySQL'],
    summary: 'Penambahan fitur penukaran poin ke GoPay dan OVO.',
  },
  {
    name: 'Simonas',
    org: 'Kementerian Kominfo',
    period: '2021',
    stack: ['Laravel', 'PostgreSQL'],
    summary: 'Modul survei dan perbaikan sistem untuk kebutuhan kementerian.',
  },
  {
    name: 'Jimshoney Online Shop',
    org: 'Jimshoney Indonesia',
    period: '2022',
    stack: ['Laravel', 'MySQL'],
    summary: 'Website online shop dengan sistem pembayaran manual.',
  },
  {
    name: 'LPH Al-mumtazah',
    org: 'Sertifikasi Halal',
    period: '2022–2023',
    stack: ['Laravel', 'MySQL'],
    summary: 'Aplikasi web untuk mendukung proses sertifikasi halal.',
  },
  {
    name: 'Tiket Kapal Tradisional',
    org: 'PT Samudra Sumber Artha',
    period: '2021',
    stack: ['Laravel', 'Xendit'],
    summary: 'Pemesanan tiket kapal dengan integrasi payment gateway Xendit.',
  },
  {
    name: 'Booking Videotron',
    org: 'Multivision Prima',
    period: '2021',
    stack: ['Laravel', 'MySQL'],
    summary: 'Aplikasi web untuk booking jadwal penyewaan LED screen / videotron.',
  },
  {
    name: 'Company Profile',
    org: 'PT Asuransi Tri Pakarta',
    period: '2021',
    stack: ['Laravel', 'Bootstrap'],
    summary: 'Company profile + CMS untuk konten dinamis, dari UI/UX ke HTML/CSS.',
  },
  {
    name: 'Point of Sale',
    org: 'Jangkar Elektronik',
    period: '2019',
    stack: ['Laravel', 'MySQL'],
    summary: 'Aplikasi kasir penjualan untuk toko alat-alat elektronik.',
  },
  {
    name: 'Portal Berita',
    org: 'KPU Karawang',
    period: '2019',
    stack: ['CodeIgniter', 'MySQL'],
    summary: 'Membangun portal berita frontend dan backend dengan CodeIgniter.',
  },
  {
    name: 'Monitoring Sistem',
    org: 'PT Surya Madani Sinergi',
    period: '2019',
    stack: ['Laravel', 'MySQL'],
    summary: 'Website monitoring penagihan pembayaran untuk kebutuhan marketing.',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

export const caseStudyProjects = projects.filter((p) => p.caseStudy)
