export interface Profile {
  name: string;
  username: string;
  role: string;
  siteUrl: string;
  location: string;
  timezone: string;
  workPreference: string;
  email: string;
  whatsapp: string;
  whatsappDisplay: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  languages: string;
  languagesId: string;
}

export interface HighlightItem {
  value: string;
  label: string;
}

export interface SkillGroup {
  category: string;
  categoryId: string;
  items: string[];
}

export interface ProjectItem {
  name: string;
  category: string;
  categoryId: string;
  url: string;
  host: string;
  description: string;
  descriptionId: string;
  stack: string[];
}

export interface ExperienceItem {
  role: string;
  roleId: string;
  company: string;
  type: string;
  typeId: string;
  location: string;
  locationId: string;
  period: string;
  periodId: string;
  bullets: string[];
  bulletsId: string[];
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  degreeId: string;
  period: string;
  periodId: string;
  gpa: string;
}

export interface AwardItem {
  title: string;
  titleId: string;
  issuer: string;
  issuerId: string;
  date: string;
  dateId: string;
  detail: string;
  detailId: string;
  url?: string;
  source?: string;
}

export interface PressItem {
  title: string;
  publication: string;
  url: string;
}

export const profile: Profile = {
  name: "Aldi Jaya Mulyana",
  username: "jayngoding",
  role: "Software Engineer",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://jayngoding.vercel.app",
  location: "South Jakarta, Indonesia",
  timezone: "UTC+7 (WIB)",
  workPreference: "Remote · Hybrid · Full-time",
  email: "aldijaya280902@gmail.com",
  whatsapp: "https://wa.me/6287826753532",
  whatsappDisplay: "+62 878-2675-3532",
  github: "https://github.com/jayngoding",
  githubHandle: "github.com/jayngoding",
  linkedin: "https://www.linkedin.com/in/mulyonoui/",
  linkedinHandle: "linkedin.com/in/mulyonoui",
  languages: "Indonesian (Native), English (Working Proficiency)",
  languagesId: "Bahasa Indonesia (Aktif/Utama), Bahasa Inggris (Profesional)",
};

export const highlights: HighlightItem[] = [
  { value: "3+ yrs", label: "Software development" },
  { value: "6 live", label: "Production systems" },
  { value: "Go · Laravel", label: "Core backend stack" },
  { value: "4.00 / 4.00", label: "GPA (B.S. & A.S.)" },
];

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    categoryId: "Bahasa Pemrograman",
    items: ["Go", "Rust", "PHP", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Frameworks",
    categoryId: "Framework & Library",
    items: [
      "Laravel",
      "CodeIgniter 4",
      "Express.js",
      "Node.js",
      "Next.js",
      "React",
      "Svelte",
      "Vue.js",
      "Tailwind CSS",
      "Filament",
    ],
  },
  {
    category: "Databases & Messaging",
    categoryId: "Database & Messaging",
    items: [
      "PostgreSQL",
      "MySQL",
      "Oracle DB",
      "Redis",
      "Kafka",
      "MongoDB",
      "Prisma",
    ],
  },
  {
    category: "Tools & Infrastructure",
    categoryId: "Tools & Infrastruktur",
    items: ["Docker", "Linux", "Git", "MinIO", "Grafana", "REST API"],
  },
  {
    category: "AI & Automation",
    categoryId: "AI & Otomatisasi",
    items: [
      "OpenAI API",
      "Gemini API",
      "LangChain",
      "RAG",
      "n8n",
      "Prompt Engineering",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    name: "Telkomsel DigiPort",
    category: "Enterprise · Telecom",
    categoryId: "Enterprise · Telekomunikasi",
    url: "https://dashboard.digiport.telkomsel.com/",
    host: "dashboard.digiport.telkomsel.com",
    description:
      "Digital partnership portal used by Telkomsel vendors and enterprise partners for onboarding and cooperation workflows.",
    descriptionId:
      "Portal kemitraan digital (DigiPort) untuk vendor dan mitra enterprise Telkomsel dalam proses onboarding dan kerja sama.",
    stack: ["Next.js", "TypeScript", "REST API"],
  },
  {
    name: "Tokenan Payment",
    category: "Fintech · Payment Gateway",
    categoryId: "Fintech · Payment Gateway",
    url: "https://tokenan.com/user/login",
    host: "tokenan.com",
    description:
      "Payment gateway platform supporting merchant dashboards, transaction processing, and third-party payment integrations.",
    descriptionId:
      "Platform payment gateway yang menangani dashboard merchant, pemrosesan transaksi, dan integrasi pembayaran pihak ketiga.",
    stack: ["Laravel", "PHP", "MySQL"],
  },
  {
    name: "PT. Asamulia Indomanpower",
    category: "Enterprise Operations",
    categoryId: "Operasional Perusahaan",
    url: "https://myasamulia.com/login",
    host: "myasamulia.com",
    description:
      "Internal administration and manpower tracking portal streamlining daily operational records.",
    descriptionId:
      "Portal administrasi internal dan pengelolaan data tenaga kerja untuk mendukung operasional harian perusahaan.",
    stack: ["Laravel", "Filament", "MySQL"],
  },
  {
    name: "Bubur Bayi Little Meal",
    category: "Retail · Admin System",
    categoryId: "Retail · Sistem Admin",
    url: "https://admin.buburbayilittlemeal.com/",
    host: "admin.buburbayilittlemeal.com",
    description:
      "Back-office dashboard for daily order processing, catalog management, and sales reporting.",
    descriptionId:
      "Dashboard back-office untuk pengelolaan pesanan harian, manajemen produk, dan laporan penjualan.",
    stack: ["Laravel", "PHP", "Bootstrap", "MySQL"],
  },
  {
    name: "PT. Reang Noto Bersama",
    category: "Internal System",
    categoryId: "Sistem Internal",
    url: "https://my-rnb.com/admin/login",
    host: "my-rnb.com",
    description:
      "Corporate administration system built to centralize internal workflows and operational data.",
    descriptionId:
      "Sistem administrasi perusahaan untuk memusatkan alur kerja internal dan data operasional.",
    stack: ["Laravel", "Filament", "MySQL"],
  },
  {
    name: "Attendify",
    category: "SaaS · HRIS",
    categoryId: "SaaS · HRIS",
    url: "https://attendify.id/",
    host: "attendify.id",
    description:
      "Online attendance, project logging, and employee work monitoring platform for companies.",
    descriptionId:
      "Platform absensi online, pencatatan proyek, dan pemantauan kerja karyawan untuk perusahaan.",
    stack: ["CodeIgniter 4", "PHP", "Bootstrap", "MySQL"],
  },
  {
    name: "Green Generation Kudus",
    category: "Organization · Admin Portal",
    categoryId: "Organisasi · Portal Admin",
    url: "https://admin.greengenerationkudus.or.id/login",
    host: "admin.greengenerationkudus.or.id",
    description:
      "Administrative portal for Green Generation Kudus supporting organization data management and operational workflows.",
    descriptionId:
      "Portal administrasi untuk Green Generation Kudus guna mendukung pengelolaan data organisasi dan alur operasional.",
    stack: ["Laravel", "Filament", "PHP", "MySQL"],
  },
  {
    name: "RDS TMS",
    category: "Enterprise · Management System",
    categoryId: "Enterprise · Sistem Manajemen",
    url: "https://tms.rds-indonesia.com/login",
    host: "tms.rds-indonesia.com",
    description:
      "Internal management system (TMS) for RDS Indonesia supporting operational tracking and administration workflows.",
    descriptionId:
      "Sistem manajemen internal (TMS) untuk RDS Indonesia guna mendukung pemantauan operasional dan administrasi.",
    stack: ["Laravel", "Filament", "PHP", "MySQL"],
  },
  {
    name: "AJL Logistik Indonesia",
    category: "Logistics · Company Portal",
    categoryId: "Logistik · Portal Perusahaan",
    url: "https://ajllogistik.com/",
    host: "ajllogistik.com",
    description:
      "Corporate logistics platform for PT. AJL Logistik Indonesia covering supply chain, cargo services, WMS warehousing, and live TMS tracking.",
    descriptionId:
      "Platform logistik PT. AJL Logistik Indonesia yang mencakup layanan rantai pasok, pengiriman kargo, pergudangan WMS, dan pelacakan TMS live.",
    stack: ["Web Platform", "REST API", "TMS Integration"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "IT Application Development",
    roleId: "IT Application Development",
    company: "PT. Klik Digital Sinergi",
    type: "Contract · Hybrid",
    typeId: "Kontrak · Hybrid",
    location: "South Jakarta, Indonesia",
    locationId: "Jakarta Selatan, Indonesia",
    period: "Jan 2025 – Present",
    periodId: "Jan 2025 – Saat ini",
    bullets: [
      "Engineered and maintained enterprise backend services in Go and Laravel, reducing API response times by ~30% across 5+ corporate client systems during digital transformation initiatives.",
      "Designed RESTful APIs and relational database integrations supporting multi-tenant operational workflows, cutting manual reporting effort by ~40%.",
      "Collaborated with cross-functional product and QA teams to ship production features on schedule with high uptime across enterprise deployments.",
    ],
    bulletsId: [
      "Mengembangkan dan memelihara layanan backend enterprise dengan Go dan Laravel, memangkas waktu respons API hingga ~30% pada 5+ sistem klien korporat selama proyek transformasi digital.",
      "Merancang RESTful API dan integrasi database relasional untuk alur operasional multi-klien, mengurangi proses pelaporan manual hingga ~40%.",
      "Berkolaborasi dengan tim produk dan QA untuk merilis fitur produksi tepat waktu dengan stabilitas tinggi pada sistem enterprise.",
    ],
    stack: ["Go", "Laravel", "REST API", "Enterprise Systems"],
  },
  {
    role: "Back End Developer",
    roleId: "Back End Developer",
    company: "PT. Klik Digital Sinergi",
    type: "Freelance · Remote",
    typeId: "Freelance · Remote",
    location: "South Jakarta, Indonesia",
    locationId: "Jakarta Selatan, Indonesia",
    period: "Sep 2024 – Dec 2024",
    periodId: "Sep 2024 – Des 2024",
    bullets: [
      "Built RESTful backend APIs and normalized PostgreSQL schemas powering 3 client-facing web applications serving 1,000+ monthly active users.",
      "Optimized SQL queries and indexing for core operational workflows, reducing average query latency from ~900ms to ~300ms (~65% faster).",
    ],
    bulletsId: [
      "Membangun RESTful API backend dan skema database PostgreSQL ternormalisasi untuk 3 aplikasi web klien dengan 1.000+ pengguna aktif bulanan.",
      "Mengoptimalkan query SQL dan indexing pada alur operasional utama, menurunkan rata-rata latensi query dari ~900ms menjadi ~300ms (~65% lebih cepat).",
    ],
    stack: ["Laravel", "PostgreSQL"],
  },
  {
    role: "Full Stack Developer",
    roleId: "Full Stack Developer",
    company: "PT Satu Sistem Integrasi",
    type: "Freelance · Remote",
    typeId: "Freelance · Remote",
    location: "South Jakarta, Indonesia",
    locationId: "Jakarta Selatan, Indonesia",
    period: "Jan 2024 – Dec 2024",
    periodId: "Jan 2024 – Des 2024",
    bullets: [
      "Delivered 4+ end-to-end web applications from UI and API design to MySQL/PostgreSQL deployment for SME and enterprise clients, reducing delivery turnaround by ~25%.",
      "Integrated third-party payment gateway and external APIs using Laravel and Express.js, improving automated transaction processing reliability by ~15%.",
    ],
    bulletsId: [
      "Menyelesaikan 4+ aplikasi web end-to-end mulai dari UI, API, hingga deployment database untuk klien UMKM dan enterprise, mempercepat waktu rilis hingga ~25%.",
      "Mengintegrasikan payment gateway pihak ketiga dan API eksternal dengan Laravel dan Express.js, meningkatkan keandalan pemrosesan transaksi otomatis hingga ~15%.",
    ],
    stack: ["Laravel", "Express.js"],
  },
  {
    role: "Full Stack Developer",
    roleId: "Full Stack Developer",
    company: "PT Baracipta Esa Engineering",
    type: "Internship · On-site",
    typeId: "Magang · On-site",
    location: "Yogyakarta, Indonesia",
    locationId: "Yogyakarta, Indonesia",
    period: "Aug 2023 – Dec 2023",
    periodId: "Agu 2023 – Des 2023",
    bullets: [
      "Resolved 20+ production bugs and shipped 8+ feature enhancements in CodeIgniter and MySQL over 5 months, reducing recurring support tickets by ~25%.",
      "Maintained and upgraded database modules for 3 internal and client web systems while supporting live production operations.",
    ],
    bulletsId: [
      "Menyelesaikan 20+ bug produksi dan merilis 8+ peningkatan fitur dengan CodeIgniter dan MySQL dalam 5 bulan, menurunkan tiket dukungan berulang hingga ~25%.",
      "Memelihara dan memperbarui modul database pada 3 sistem web internal dan klien selama dukungan operasional produksi.",
    ],
    stack: ["CodeIgniter", "MySQL"],
  },
];

export const educations: EducationItem[] = [
  {
    institution: "Universitas Nusa Mandiri",
    degree: "Bachelor's Degree, Information Systems",
    degreeId: "S1 Sistem Informasi",
    period: "Mar 2025 – Feb 2026",
    periodId: "Mar 2025 – Feb 2026",
    gpa: "4.00",
  },
  {
    institution: "Universitas Bina Sarana Informatika",
    degree: "Associate's Degree, Information Systems",
    degreeId: "D3 Sistem Informasi",
    period: "Sep 2021 – Aug 2024",
    periodId: "Sep 2021 – Agu 2024",
    gpa: "4.00",
  },
];

export const awards: AwardItem[] = [
  {
    title: "Best Graduate (Wisudawan Terbaik)",
    titleId: "Wisudawan Terbaik",
    issuer: "Universitas Bina Sarana Informatika",
    issuerId: "Universitas Bina Sarana Informatika",
    date: "Dec 2024",
    dateId: "Des 2024",
    detail:
      "18th Graduation Ceremony · D3 Information Systems, Tasikmalaya Campus (GPA 4.00/4.00).",
    detailId:
      "Wisuda ke-18 · Program Studi Sistem Informasi (D3), Kampus Kota Tasikmalaya (IPK 4.00/4.00).",
    url: "https://news.bsi.ac.id/berita/aldi-jaya-mulyana-wisudawan-ubsi-yang-sukses-jadi-fullstack-developer-dan-koordinator-kampus-mengajar/",
    source: "BSI News",
  },
  {
    title: "Best Performance Mentee — Magang Merdeka",
    titleId: "Best Performance Mentee — Magang Merdeka",
    issuer: "Kampus Merdeka (MSIB)",
    issuerId: "Kampus Merdeka (MSIB)",
    date: "2024",
    dateId: "2024",
    detail:
      "Recognized for performance during the independent internship program, covered by Republika.",
    detailId:
      "Penghargaan atas kinerja terbaik selama program Magang Merdeka, diliput oleh Republika.",
    url: "https://news.republika.co.id/berita/s7umrx423/mahasiswa-universitas-bsi-raih-penghargaan-best-performance-mentee-magang-merdeka",
    source: "Republika",
  },
];

export const press: PressItem[] = [
  {
    title:
      "Aldi Jaya Mulyana Wisudawan UBSI yang Sukses Jadi Fullstack Developer dan Koordinator Kampus Mengajar",
    publication: "BSI News",
    url: "https://news.bsi.ac.id/berita/aldi-jaya-mulyana-wisudawan-ubsi-yang-sukses-jadi-fullstack-developer-dan-koordinator-kampus-mengajar/",
  },
  {
    title:
      "Mahasiswa Universitas BSI Raih Penghargaan Best Performance Mentee Magang Merdeka",
    publication: "Republika",
    url: "https://news.republika.co.id/berita/s7umrx423/mahasiswa-universitas-bsi-raih-penghargaan-best-performance-mentee-magang-merdeka",
  },
];
