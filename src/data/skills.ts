// Skills Alfian Maulana (dari CV), dikelompokkan per layer — sesuai PRD Section 3.5.

export interface SkillGroup {
  id: string
  label: string // label monospace bergaya terminal
  title: string
  blurb: string
  accent: 'signal' | 'flux' | 'ember'
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: '~/backend',
    title: 'Backend',
    blurb: 'Fondasi utama saya — logika bisnis, API, dan sistem yang rapi selama 6+ tahun.',
    accent: 'signal',
    items: ['PHP', 'Laravel', 'Filament', 'Livewire', 'CodeIgniter', 'Python'],
  },
  {
    id: 'frontend',
    label: '~/frontend',
    title: 'Frontend & Mobile',
    blurb: 'Antarmuka web yang rapi sampai aplikasi mobile hybrid.',
    accent: 'flux',
    items: ['JavaScript', 'Tailwind CSS', 'Bootstrap', 'Blade', 'Ionic', 'Kotlin'],
  },
  {
    id: 'database',
    label: '~/database',
    title: 'Database',
    blurb: 'Terbiasa dari MySQL sampai Oracle di lingkungan enterprise.',
    accent: 'ember',
    items: ['MySQL', 'PostgreSQL', 'Oracle'],
  },
  {
    id: 'workflow',
    label: '~/tools',
    title: 'Tools & Workflow',
    blurb: 'Cara saya membangun, mengintegrasikan, dan merilis dengan andal.',
    accent: 'signal',
    items: ['Git', 'CI/CD', 'Cloud Server', 'Linux', 'Payment Gateway', 'LDAP/AD'],
  },
]
