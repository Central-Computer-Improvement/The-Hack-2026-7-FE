/**
 * Dummy job-listing data + filter option lists for the `/manajemen-lowongan`
 * page. Photos are royalty-free placeholders from Lorem Picsum
 * (picsum.photos) — swap for real listing photos once the backend is wired up.
 */

import { DEFAULT_CATEGORIES } from "@/components/layout/CategoryFilterBar";
import type { NavDropdownConfig } from "@/components/layout/Navbar";

export type JobListing = {
  id: string;
  title: string;
  description: string;
  salary: string;
  schedule: string;
  imageSrc: string;
  category: string;
  duration: string;
  workType: string;
  location: string;
  /** Shows a small gradient droplet badge before the title on the job card, for select/hot listings. */
  featured?: boolean;
};

export const ALL_CATEGORY = "Semua Kategori";
export const ALL_DURATION = "Semua Durasi";
export const ALL_WORK_TYPE = "Semua Cara Kerja";
export const ALL_LOCATION = "Semua Lokasi";

/** Same 11 categories as the sticky `CategoryFilterBar` tabs (`DEFAULT_CATEGORIES`) — kept as one list so both stay in sync. */
export const CATEGORY_OPTIONS = [ALL_CATEGORY, ...DEFAULT_CATEGORIES.map((c) => c.label)];

export const DURATION_OPTIONS = [
  ALL_DURATION,
  "Paruh-waktu",
  "Penuh-waktu",
  "Magang",
  "Kontrak",
  "Proyek (freelance)",
];

export const WORK_TYPE_OPTIONS = [
  ALL_WORK_TYPE,
  "Bekerja dimana saja",
  "Work From Office",
  "Hybrid",
  "On-site",
];

export const LOCATION_OPTIONS = [
  ALL_LOCATION,
  "Bandung",
  "Jakarta",
  "Surabaya",
  "Yogyakarta",
  "Remote / Seluruh Indonesia",
];

export type JobFilters = {
  /**
   * One shared value for all three category pickers on the page — the
   * Navbar's "Cari Kerja" dropdown, the sticky `CategoryFilterBar` tabs, and
   * the filter bar's "Kategori:" pill. Picking a category from any of them
   * updates this and the other two follow (tab underline moves, pill
   * appears/updates). `ALL_CATEGORY` means "no category selected".
   */
  category: string;
  duration: string;
  workType: string;
  location: string;
  search: string;
  /** From the Navbar's search box — independent of `search` (the filter bar's "Cari Judul"), both apply together. */
  navSearch: string;
};

export const DEFAULT_FILTERS: JobFilters = {
  category: ALL_CATEGORY,
  duration: ALL_DURATION,
  workType: ALL_WORK_TYPE,
  location: ALL_LOCATION,
  search: "",
  navSearch: "",
};

/** Category tabs for the sticky `CategoryFilterBar` on job-listing pages — the same list/icons as everywhere else `CategoryFilterBar` shows up (e.g. the homepage). */
export const JOB_CATEGORY_TABS = DEFAULT_CATEGORIES;

/**
 * Builds the Navbar's "Cari Kerja" dropdown from the same category list as
 * `CategoryFilterBar`, so picking one there sets `category` exactly like
 * clicking the matching tab would — same underline, same `JobGrid` filter.
 * For use on `/manajemen-lowongan` itself, where something is listening to
 * that state. Elsewhere, use `buildCariKerjaLinkDropdown` instead.
 */
export function buildCariKerjaDropdown(onSelectCategory: (category: string) => void): NavDropdownConfig {
  return {
    label: "Cari Kerja",
    items: JOB_CATEGORY_TABS.map((category) => ({
      label: category.label,
      onClick: () => onSelectCategory(category.label),
    })),
  };
}

/**
 * Cross-page variant of `buildCariKerjaDropdown` — for the Navbar on pages
 * other than `/manajemen-lowongan` (e.g. `/kursus`), where picking a
 * category needs to navigate there (with `?category=` set) rather than
 * update local state nothing on the current page is reading.
 */
export function buildCariKerjaLinkDropdown(): NavDropdownConfig {
  return {
    label: "Cari Kerja",
    items: JOB_CATEGORY_TABS.map((category) => ({
      label: category.label,
      href: `/manajemen-lowongan?category=${encodeURIComponent(category.label)}`,
    })),
  };
}

export const JOB_LISTINGS: JobListing[] = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    description:
      "Membangun antarmuka web yang responsif dan cepat bersama tim produk, kolaborasi erat dengan desainer UI/UX.",
    salary: "IDR 4.500.000 / bulan",
    schedule: "09:00 - 17:00",
    imageSrc: "https://picsum.photos/seed/frontend-developer/600/450",
    category: "Teknologi & Informasi",
    duration: "Penuh-waktu",
    workType: "Hybrid",
    location: "Bandung",
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer",
    description:
      "Merancang dan memelihara REST API serta skema database untuk platform marketplace yang sedang berkembang.",
    salary: "USD 25 / jam",
    schedule: "Fleksibel",
    imageSrc: "https://picsum.photos/seed/backend-engineer/600/450",
    category: "Teknologi & Informasi",
    duration: "Proyek (freelance)",
    workType: "Bekerja dimana saja",
    location: "Remote / Seluruh Indonesia",
    featured: true,
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    description:
      "Merancang wireframe, prototipe, dan design system untuk aplikasi mobile banking bersama tim produk.",
    salary: "IDR 3.800.000 / bulan",
    schedule: "10:00 - 16:00",
    imageSrc: "https://picsum.photos/seed/ui-ux-designer/600/450",
    category: "Grafik & Desain",
    duration: "Magang",
    workType: "Work From Office",
    location: "Jakarta",
  },
  {
    id: "social-media-specialist",
    title: "Social Media Specialist",
    description:
      "Menyusun kalender konten dan mengelola akun media sosial brand fashion lokal agar makin dikenal luas.",
    salary: "IDR 500.000 / minggu",
    schedule: "13:00 - 17:00",
    imageSrc: "https://picsum.photos/seed/social-media-specialist/600/450",
    category: "Digital Marketing",
    duration: "Paruh-waktu",
    workType: "Bekerja dimana saja",
    location: "Surabaya",
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    description:
      "Mengolah data penjualan menjadi dashboard dan insight yang mudah dipahami tim manajemen.",
    salary: "IDR 5.200.000 / bulan",
    schedule: "08:30 - 16:30",
    imageSrc: "https://picsum.photos/seed/data-analyst/600/450",
    category: "Analisa Data",
    duration: "Kontrak",
    workType: "On-site",
    location: "Yogyakarta",
  },
  {
    id: "video-editor",
    title: "Video Editor",
    description:
      "Mengedit video konten edukasi untuk kanal YouTube dengan gaya penyampaian yang ringan dan menarik.",
    salary: "IDR 150.000 / video",
    schedule: "Fleksibel",
    imageSrc: "https://picsum.photos/seed/video-editor/600/450",
    category: "Vidio & Animasi",
    duration: "Proyek (freelance)",
    workType: "Bekerja dimana saja",
    location: "Remote / Seluruh Indonesia",
  },
  {
    id: "mobile-developer",
    title: "Mobile App Developer",
    description:
      "Mengembangkan aplikasi mobile lintas platform (Flutter) untuk startup logistik yang sedang berkembang pesat.",
    salary: "IDR 6.000.000 / bulan",
    schedule: "09:00 - 18:00",
    imageSrc: "https://picsum.photos/seed/mobile-developer/600/450",
    category: "Teknologi & Informasi",
    duration: "Penuh-waktu",
    workType: "Hybrid",
    location: "Bandung",
    featured: true,
  },
  {
    id: "content-writer",
    title: "Content Writer",
    description:
      "Menulis artikel SEO dan copy pemasaran untuk beberapa brand e-commerce sekaligus.",
    salary: "IDR 80.000 / artikel",
    schedule: "Fleksibel",
    imageSrc: "https://picsum.photos/seed/content-writer/600/450",
    category: "Digital Marketing",
    duration: "Paruh-waktu",
    workType: "Bekerja dimana saja",
    location: "Jakarta",
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    description:
      "Membuat materi visual untuk kampanye iklan digital, mulai dari banner hingga konten media sosial.",
    salary: "IDR 3.200.000 / bulan",
    schedule: "09:00 - 16:00",
    imageSrc: "https://picsum.photos/seed/graphic-designer/600/450",
    category: "Grafik & Desain",
    duration: "Penuh-waktu",
    workType: "On-site",
    location: "Surabaya",
  },
  {
    id: "seo-specialist",
    title: "SEO Specialist",
    description:
      "Mengoptimasi peringkat pencarian website klien dan menyusun laporan performa bulanan.",
    salary: "IDR 4.000.000 / bulan",
    schedule: "09:00 - 17:00",
    imageSrc: "https://picsum.photos/seed/seo-specialist/600/450",
    category: "Digital Marketing",
    duration: "Kontrak",
    workType: "Hybrid",
    location: "Jakarta",
  },
  {
    id: "business-intelligence-analyst",
    title: "Business Intelligence Analyst",
    description:
      "Membangun laporan BI dan visualisasi data untuk mendukung pengambilan keputusan tim eksekutif.",
    salary: "IDR 7.000.000 / bulan",
    schedule: "08:00 - 16:00",
    imageSrc: "https://picsum.photos/seed/bi-analyst/600/450",
    category: "Analisa Data",
    duration: "Penuh-waktu",
    workType: "On-site",
    location: "Jakarta",
    featured: true,
  },
  {
    id: "motion-graphic-designer",
    title: "Motion Graphic Designer",
    description:
      "Membuat animasi 2D untuk iklan produk dan konten promosi di berbagai platform media sosial.",
    salary: "IDR 200.000 / video",
    schedule: "Fleksibel",
    imageSrc: "https://picsum.photos/seed/motion-graphic/600/450",
    category: "Vidio & Animasi",
    duration: "Proyek (freelance)",
    workType: "Bekerja dimana saja",
    location: "Yogyakarta",
  },
  {
    id: "product-designer",
    title: "Product Designer",
    description:
      "Merancang pengalaman pengguna end-to-end untuk fitur baru aplikasi fintech, dari riset sampai handoff.",
    salary: "IDR 8.500.000 / bulan",
    schedule: "09:00 - 17:00",
    imageSrc: "https://picsum.photos/seed/product-designer/600/450",
    category: "Grafik & Desain",
    duration: "Penuh-waktu",
    workType: "Hybrid",
    location: "Bandung",
  },
  {
    id: "data-scientist-intern",
    title: "Data Scientist Intern",
    description:
      "Membantu tim data science membangun model prediksi churn pelanggan dan mendokumentasikan hasilnya.",
    salary: "IDR 2.500.000 / bulan",
    schedule: "09:00 - 15:00",
    imageSrc: "https://picsum.photos/seed/data-scientist-intern/600/450",
    category: "Analisa Data",
    duration: "Magang",
    workType: "Work From Office",
    location: "Surabaya",
  },
  {
    id: "copywriter",
    title: "Copywriter",
    description:
      "Menulis naskah iklan yang persuasif untuk kampanye multi-channel brand kecantikan lokal.",
    salary: "IDR 3.500.000 / bulan",
    schedule: "10:00 - 18:00",
    imageSrc: "https://picsum.photos/seed/copywriter/600/450",
    category: "Digital Marketing",
    duration: "Paruh-waktu",
    workType: "Bekerja dimana saja",
    location: "Remote / Seluruh Indonesia",
  },
  {
    id: "novel-editor",
    title: "Editor Naskah Novel",
    description:
      "Menyunting naskah novel penulis indie sebelum naik cetak — tata bahasa, alur, dan konsistensi karakter.",
    salary: "IDR 60.000 / halaman",
    schedule: "Fleksibel",
    imageSrc: "https://picsum.photos/seed/novel-editor/600/450",
    category: "Karya Tulis",
    duration: "Proyek (freelance)",
    workType: "Bekerja dimana saja",
    location: "Remote / Seluruh Indonesia",
  },
  {
    id: "podcast-producer",
    title: "Podcast Producer",
    description:
      "Merekam, mengedit, dan mixing audio podcast mingguan, termasuk riset topik dan booking narasumber.",
    salary: "IDR 3.000.000 / bulan",
    schedule: "13:00 - 18:00",
    imageSrc: "https://picsum.photos/seed/podcast-producer/600/450",
    category: "Musik & Audio",
    duration: "Paruh-waktu",
    workType: "Hybrid",
    location: "Jakarta",
  },
  {
    id: "business-development-associate",
    title: "Business Development Associate",
    description:
      "Mencari dan menjalin kerja sama dengan mitra bisnis baru, menyusun proposal, dan memantau pipeline penjualan.",
    salary: "IDR 5.500.000 / bulan",
    schedule: "09:00 - 17:00",
    imageSrc: "https://picsum.photos/seed/business-dev/600/450",
    category: "Bisnis",
    duration: "Penuh-waktu",
    workType: "On-site",
    location: "Jakarta",
    featured: true,
  },
  {
    id: "interior-design-assistant",
    title: "Interior Design Assistant",
    description:
      "Membantu membuat moodboard, denah ruang, dan render 3D untuk proyek interior rumah tinggal dan kafe.",
    salary: "IDR 2.800.000 / bulan",
    schedule: "09:00 - 16:00",
    imageSrc: "https://picsum.photos/seed/interior-design/600/450",
    category: "Desain Interior",
    duration: "Magang",
    workType: "Work From Office",
    location: "Bandung",
  },
  {
    id: "ai-prompt-engineer",
    title: "AI Prompt Engineer",
    description:
      "Merancang dan menguji prompt untuk fitur chatbot berbasis LLM, serta mengevaluasi kualitas jawabannya.",
    salary: "IDR 9.000.000 / bulan",
    schedule: "Fleksibel",
    imageSrc: "https://picsum.photos/seed/ai-prompt-engineer/600/450",
    category: "Layanan AI",
    duration: "Kontrak",
    workType: "Bekerja dimana saja",
    location: "Remote / Seluruh Indonesia",
    featured: true,
  },
  {
    id: "community-manager",
    title: "Community Manager",
    description:
      "Mengelola komunitas online produk, menjawab pertanyaan member, dan menyusun acara gathering rutin.",
    salary: "IDR 4.200.000 / bulan",
    schedule: "10:00 - 18:00",
    imageSrc: "https://picsum.photos/seed/community-manager/600/450",
    category: "Sosial",
    duration: "Penuh-waktu",
    workType: "Hybrid",
    location: "Yogyakarta",
  },
];
