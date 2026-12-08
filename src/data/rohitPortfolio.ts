export type DomainId = 'erp' | 'mobile' | 'integrations'

export interface DomainProject {
  id: string
  domain: DomainId
  title: string
  subtitle: string
  shortSummary: string
  engineeredOn: string[]
  commonTools: string[]
  githubUrl: string
  liveUrl?: string
  accentBg: string
  badgeIcons: [string, string]
  tag: string
}

export interface CityPin {
  id: string
  companyOrApp: string
  roleOrType: string
  location: string
  mode: string
  tags: string[]
  scoreLabel: string
  scoreValue: string
  githubUrl: string
  xPercent: number
  yPercent: number
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const ROHIT_PROFILE = {
  brand: 'rohit',
  fullName: 'Rohit Kumar Soni',
  githubHandle: 'Rohitkumarthongar',
  role: 'ERPNext / Frappe Techno-Functional Developer & Full-Stack Builder',
  company: 'Hybrowlabs Technologies',
  location: 'Jaipur, Rajasthan, India',
  email: 'rohitkumarsoni713@gmail.com',
  phone: '+91-82331-89764',
  github: 'https://github.com/Rohitkumarthongar',
  linkedin: 'https://www.linkedin.com/in/rohitkumarsoni',
  heroHeadline: 'Build systems that fit your business, with',
  heroSubline:
    'ERPNext & Frappe v16 · Native Android (Kotlin) & Flutter · Next.js & Integrations',
}

export const ECOSYSTEM_STACK = [
  'Frappe v16',
  'ERPNext',
  'Python',
  'Kotlin',
  'Jetpack Compose',
  'Flutter',
  'Next.js',
  'TypeScript',
  'PostgreSQL',
  'Redis',
  'Docker',
  'WhatsApp Cloud',
  'ML Kit OCR',
  'Razorpay',
  'TallyPrime',
  'Laravel',
  'Tailwind CSS',
  'REST & Webhooks',
]

export const DOMAIN_TABS: { id: DomainId; label: string; headlineWord: string }[] = [
  { id: 'erp', label: 'ERP & Operations', headlineWord: 'ERP & Operations' },
  { id: 'mobile', label: 'Mobile & Logistics', headlineWord: 'Mobile & Logistics' },
  { id: 'integrations', label: 'AI & Integrations', headlineWord: 'AI & Integrations' },
]

export const DOMAIN_PROJECTS: DomainProject[] = [
  // ERP & Operations
  {
    id: 'agency-os',
    domain: 'erp',
    title: 'AgencyOS',
    subtitle: 'Digital Agency ERP on Frappe v16',
    shortSummary: 'Unified clients, ad campaigns, content & studio ops inside ERPNext.',
    engineeredOn: [
      'Client & campaign pipelines',
      'Studio operations & billing',
      'Automated AI workflows',
      'Frappe Semgrep & CI checks',
    ],
    commonTools: ['ERPNext', 'Frappe v16', 'Python', 'Ruff'],
    githubUrl: 'https://github.com/Rohitkumarthongar/AgencyOS',
    accentBg: 'from-[#3D2B22] to-[#241914]',
    badgeIcons: ['layers', 'spark'],
    tag: 'Frappe v16',
  },
  {
    id: 'school-os',
    domain: 'erp',
    title: 'SchoolOS',
    subtitle: 'Multi-School SaaS ERP & Portal',
    shortSummary: 'Isolated per-school sites covering Education, HRMS, Accounting & PWA.',
    engineeredOn: [
      'Multi-tenant site provisioning',
      'Admissions, fees & attendance',
      'HRMS payroll & leave hooks',
      'Family & staff PWA portal',
    ],
    commonTools: ['Frappe Education', 'ERPNext', 'HRMS', 'TypeScript'],
    githubUrl: 'https://github.com/Rohitkumarthongar/Multi-School-ERP',
    accentBg: 'from-[#422D23] to-[#241914]',
    badgeIcons: ['target', 'doc'],
    tag: 'Multi-Tenant',
  },
  {
    id: 'gym-os',
    domain: 'erp',
    title: 'GymOS Frappe',
    subtitle: 'Multi-Branch Gym & Biometric Suite',
    shortSummary: 'Branch-scoped member APIs with HMAC-SHA256 biometric attendance sync.',
    engineeredOn: [
      'Org & branch data isolation',
      'HMAC-SHA256 device ingestion',
      'Idempotent attendance events',
      'ERPNext billing & inventory',
    ],
    commonTools: ['Frappe v16', 'Python', 'Biometrics', 'ERPNext'],
    githubUrl: 'https://github.com/Rohitkumarthongar/gymos-frappe',
    accentBg: 'from-[#38271E] to-[#1F1611]',
    badgeIcons: ['chart', 'shield'],
    tag: 'Security-First',
  },
  {
    id: 'hospital-os',
    domain: 'erp',
    title: 'HospitalOS',
    subtitle: 'Healthcare & Clinical Operations',
    shortSummary: 'Patient flows, clinic scheduling, and back-office accounting on Frappe.',
    engineeredOn: [
      'Clinical intake & scheduling',
      'Departmental workflow routing',
      'Pharmacy & stock tracking',
      'Unified ERP billing bridge',
    ],
    commonTools: ['Python', 'Frappe', 'ERPNext', 'PostgreSQL'],
    githubUrl: 'https://github.com/Rohitkumarthongar/HospitalOS',
    accentBg: 'from-[#452D24] to-[#231813]',
    badgeIcons: ['doc', 'spark'],
    tag: 'Healthcare',
  },
  {
    id: 'solar-erp',
    domain: 'erp',
    title: 'Solar ERP',
    subtitle: 'Solar Operations & Project Suite',
    shortSummary: 'Laravel-powered operational ERP for solar installations and stock.',
    engineeredOn: [
      'Installation milestone tracking',
      'BOM & inventory workflows',
      'Client & quotation dashboards',
      'Role-scoped web console',
    ],
    commonTools: ['PHP', 'Laravel', 'Blade', 'MySQL'],
    githubUrl: 'https://github.com/Rohitkumarthongar/Solar-ERP-Php',
    accentBg: 'from-[#3A2820] to-[#211712]',
    badgeIcons: ['chart', 'target'],
    tag: 'Laravel',
  },

  // Mobile & Logistics
  {
    id: 'suvarnika-android',
    domain: 'mobile',
    title: 'Suvarnika Android',
    subtitle: 'Native Kotlin & Jetpack Compose App',
    shortSummary: 'Live-synced jewellery commerce app with wallet, savings plans & Razorpay.',
    engineeredOn: [
      'Zero local stale state (/api/v1)',
      'Rotating refresh token Keystore',
      'Razorpay SDK + webhook verify',
      'Plans, HUID orders & KYC upload',
    ],
    commonTools: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Razorpay'],
    githubUrl: 'https://github.com/Rohitkumarthongar/suvrnika-android',
    accentBg: 'from-[#3D2B22] to-[#241914]',
    badgeIcons: ['mobile', 'shield'],
    tag: 'Kotlin',
  },
  {
    id: 'upi-manager',
    domain: 'mobile',
    title: 'UPI Manager',
    subtitle: 'Offline-First Encrypted Ledger',
    shortSummary: 'AES-256-GCM bookkeeping with Wi-Fi peer sync & ML Kit receipt OCR.',
    engineeredOn: [
      'Hardware Android Keystore AES',
      'Local Wi-Fi multi-device sync',
      'ML Kit physical receipt OCR',
      'Multi-account UPI QR analytics',
    ],
    commonTools: ['Jetpack Compose', 'Room', 'ML Kit', 'Coroutines'],
    githubUrl: 'https://github.com/Rohitkumarthongar/UPI-Manager-',
    accentBg: 'from-[#422D23] to-[#241914]',
    badgeIcons: ['shield', 'chart'],
    tag: 'Offline-First',
  },
  {
    id: 'schoolos-driver',
    domain: 'mobile',
    title: 'SchoolOS Driver',
    subtitle: 'Flutter Fleet & Attendance App',
    shortSummary: 'Real-time school bus routes, stop check-ins, and GPS telemetry.',
    engineeredOn: [
      'Route & stop sequencing',
      'Pickup & drop-off attendance',
      'Live driver GPS streaming',
      'Synced with SchoolOS backend',
    ],
    commonTools: ['Flutter', 'Dart', 'GPS', 'REST APIs'],
    githubUrl: 'https://github.com/Rohitkumarthongar/schoolos-driver-app',
    accentBg: 'from-[#38271E] to-[#1F1611]',
    badgeIcons: ['map', 'mobile'],
    tag: 'Flutter',
  },
  {
    id: 'gps-map-camera',
    domain: 'mobile',
    title: 'GPS Map Camera',
    subtitle: 'Field Proof & Geo-Stamp Android App',
    shortSummary: 'Embeds live coordinates, mini-maps, and timestamps into field photos.',
    engineeredOn: [
      'Live GPS & address overlay',
      'Embedded map tile stamping',
      'Tamper-evident timestamps',
      'Field logistics verification',
    ],
    commonTools: ['Kotlin', 'Android SDK', 'Location API', 'CameraX'],
    githubUrl: 'https://github.com/Rohitkumarthongar/GPS-Tracking',
    accentBg: 'from-[#452D24] to-[#231813]',
    badgeIcons: ['map', 'target'],
    tag: 'Geo-Verify',
  },
  {
    id: 'cargo-tms',
    domain: 'mobile',
    title: 'Cargo & TMS',
    subtitle: 'Freight & Transport ERPNext Suite',
    shortSummary: 'Freight forwarding, fleet dispatch, and shipment costing inside ERPNext.',
    engineeredOn: [
      'Shipment & manifest tracking',
      'Freight billing & customs ops',
      'Fleet dispatch scheduling',
      'ERPNext accounting tie-in',
    ],
    commonTools: ['ERPNext', 'Frappe', 'Python', 'Logistics'],
    githubUrl: 'https://github.com/Rohitkumarthongar/cargo_management',
    accentBg: 'from-[#3A2820] to-[#211712]',
    badgeIcons: ['layers', 'map'],
    tag: 'Logistics',
  },

  // AI & Integrations
  {
    id: 'frapkeys',
    domain: 'integrations',
    title: 'Frapkeys',
    subtitle: 'Desk Keyboard Shortcuts (v15 & v16)',
    shortSummary: 'Tally-style & custom keyboard shortcuts for Frappe & ERPNext Desk.',
    engineeredOn: [
      'Auto-adapts to Frappe v15 & v16',
      'Built-in Default & Tally presets',
      'Cross-OS modifier key support',
      'Server-side conflict validation',
    ],
    commonTools: ['Frappe v15/16', 'JavaScript', 'Python', 'Desk UI'],
    githubUrl: 'https://github.com/Rohitkumarthongar/frapkeys',
    accentBg: 'from-[#3D2B22] to-[#241914]',
    badgeIcons: ['spark', 'chart'],
    tag: 'Developer Tool',
  },
  {
    id: 'frappin',
    domain: 'integrations',
    title: 'Frappin',
    subtitle: 'Smart Desk Clipboard Manager',
    shortSummary: 'User-specific clipboard history to save, search & reuse Frappe items.',
    engineeredOn: [
      'Per-user Desk clipboard vault',
      'Instant search & pin snippets',
      'One-click DocType field paste',
      'Zero external browser plugins',
    ],
    commonTools: ['Frappe', 'ERPNext', 'JavaScript', 'Python'],
    githubUrl: 'https://github.com/Rohitkumarthongar/frappin',
    accentBg: 'from-[#422D23] to-[#241914]',
    badgeIcons: ['doc', 'spark'],
    tag: 'Productivity',
  },
  {
    id: 'whatsapp-frappe',
    domain: 'integrations',
    title: 'WhatsApp for Frappe',
    subtitle: 'Meta Cloud API Integration',
    shortSummary: 'Direct two-way WhatsApp Business messaging inside ERPNext without middlemen.',
    engineeredOn: [
      'Multi-account WhatsApp setup',
      'Two-way webhook chat threads',
      'Template & invoice alerts',
      'Zero third-party gateway fees',
    ],
    commonTools: ['Meta Cloud API', 'Frappe', 'Python', 'Webhooks'],
    githubUrl: 'https://github.com/Rohitkumarthongar/Whats-app-erpnext',
    liveUrl: 'https://www.youtube.com/watch?v=nq5Kcc5e1oc',
    accentBg: 'from-[#38271E] to-[#1F1611]',
    badgeIcons: ['spark', 'target'],
    tag: 'Cloud API',
  },
  {
    id: 'ocr-doc-scanner',
    domain: 'integrations',
    title: 'OCR Doc Reader',
    subtitle: 'AI Document Extraction for Frappe',
    shortSummary: 'Reads bills, sheets & PDFs to auto-create structured Frappe documents.',
    engineeredOn: [
      'OCR table & field extraction',
      'Auto-maps to ERPNext DocTypes',
      'Validation before submission',
      'Batch document conversion',
    ],
    commonTools: ['Python', 'OCR / AI', 'Frappe v16', 'PDF'],
    githubUrl: 'https://github.com/Rohitkumarthongar/OCR_Doc_Reader',
    accentBg: 'from-[#452D24] to-[#231813]',
    badgeIcons: ['doc', 'chart'],
    tag: 'AI OCR',
  },
  {
    id: 'express-tally',
    domain: 'integrations',
    title: 'Express Tally',
    subtitle: 'TallyPrime ↔ ERPNext Sync Bridge',
    shortSummary: 'Automated ledger, voucher & GST reconciliation between Tally & ERPNext.',
    engineeredOn: [
      'Ledger & party master sync',
      'Sales/purchase voucher mapping',
      'Error-safe retry queues',
      'Audit-ready reconciliation logs',
    ],
    commonTools: ['TallyPrime', 'Python', 'ERPNext', 'XML/REST'],
    githubUrl: 'https://github.com/Rohitkumarthongar/express_tally',
    accentBg: 'from-[#3A2820] to-[#211712]',
    badgeIcons: ['layers', 'shield'],
    tag: 'Accounting',
  },
]

export const CITY_PINS: CityPin[] = [
  {
    id: 'pin-agency',
    companyOrApp: 'AgencyOS',
    roleOrType: 'ERPNext v16 Suite · Clients, Ads & Studio Ops',
    location: 'Frappe Cloud / Self-Hosted',
    mode: 'Open Source',
    tags: ['Frappe v16', 'Python', 'AI Workflows'],
    scoreLabel: 'GitHub',
    scoreValue: 'v16',
    githubUrl: 'https://github.com/Rohitkumarthongar/AgencyOS',
    xPercent: 28,
    yPercent: 42,
  },
  {
    id: 'pin-suvarnika',
    companyOrApp: 'Suvarnika Android',
    roleOrType: 'Kotlin & Jetpack Compose · Live /api/v1 Sync',
    location: 'Android + Web',
    mode: 'Production',
    tags: ['Kotlin', 'Compose', 'Razorpay'],
    scoreLabel: 'Sync',
    scoreValue: '100%',
    githubUrl: 'https://github.com/Rohitkumarthongar/suvrnika-android',
    xPercent: 68,
    yPercent: 34,
  },
  {
    id: 'pin-upi',
    companyOrApp: 'UPI Manager',
    roleOrType: 'Offline Encrypted Ledger · Wi-Fi Sync & OCR',
    location: 'Android APK',
    mode: 'Offline-First',
    tags: ['AES-256-GCM', 'Room', 'ML Kit'],
    scoreLabel: 'Crypto',
    scoreValue: '256',
    githubUrl: 'https://github.com/Rohitkumarthongar/UPI-Manager-',
    xPercent: 49,
    yPercent: 60,
  },
  {
    id: 'pin-whatsapp',
    companyOrApp: 'WhatsApp for Frappe',
    roleOrType: 'Meta Cloud API · Two-Way Messaging in ERPNext',
    location: 'Frappe App',
    mode: 'Direct API',
    tags: ['Meta API', 'Webhooks', 'Python'],
    scoreLabel: 'Latency',
    scoreValue: '<1s',
    githubUrl: 'https://github.com/Rohitkumarthongar/Whats-app-erpnext',
    xPercent: 74,
    yPercent: 65,
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What kind of systems does Rohit specialize in?',
    answer:
      'I build end-to-end ERPNext & Frappe (v15/v16) business applications, native Android apps (Kotlin & Jetpack Compose), Flutter mobile apps, and modern Next.js / React portals that connect cleanly to your existing accounting, inventory, and operations.',
  },
  {
    id: 'faq-2',
    question: 'Can you connect a custom React/Next.js or mobile app to ERPNext?',
    answer:
      'Yes. Projects like Suvarnika Android, SchoolOS PWA, and GymOS Member Portal use ERPNext/Frappe as the single source of truth while giving customers and field teams fast, custom-designed web or mobile experiences.',
  },
  {
    id: 'faq-3',
    question: 'Do you build offline-first mobile or biometric integrations?',
    answer:
      'Yes. For example, UPI Manager runs 100% offline with hardware-backed AES-256-GCM encryption and local Wi-Fi peer sync, and GymOS / SchoolOS include dedicated biometric device agents using HMAC-SHA256 verification and idempotent event IDs.',
  },
  {
    id: 'faq-4',
    question: 'What third-party integrations have you shipped?',
    answer:
      'Direct Meta WhatsApp Cloud API inside Frappe, TallyPrime accounting synchronization (Express Tally), Razorpay SDK + webhook reconciliation, AI/ML Kit OCR document extractors, and GPS fleet tracking.',
  },
  {
    id: 'faq-5',
    question: 'Do you work on both freelance builds and full-time teams?',
    answer:
      'I work as an ERPNext Developer at Hybrowlabs Technologies and take on focused consulting, architecture reviews, custom Frappe app builds, and mobile companion apps. Reach out anytime at rohitkumarsoni713@gmail.com.',
  },
  {
    id: 'faq-6',
    question: 'How do you handle code quality and upgrades (Frappe v15 to v16)?',
    answer:
      'Repositories like AgencyOS, GymOS, and Frapkeys ship with CI pipelines, Ruff/ESLint/Prettier formatting, Frappe Semgrep security rules, and clean version-isolated app structure so migrations stay predictable.',
  },
]
