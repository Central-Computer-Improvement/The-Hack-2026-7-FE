/**
 * Gelar akademik Indonesia yang relevan per kategori lowongan.
 *
 * Menggantikan daftar tetap sebelumnya ("S.Ti", "ST.Ti", "M.Ti") yang bukan
 * singkatan gelar resmi dan ditampilkan sama untuk semua kategori. Singkatan di
 * bawah mengikuti penulisan yang lazim dipakai perguruan tinggi Indonesia:
 * sarjana (S.), sarjana terapan (S.Tr.), dan ahli madya (A.Md.).
 */

import { DEFAULT_CATEGORIES } from "@/components/layout/CategoryFilterBar";

/** Ditampilkan saat belum ada kategori yang dipilih. */
export const DEFAULT_RELATED_DEGREES = ["S.Kom.", "S.T.", "S.E.", "S.Ds.", "S.I.Kom.", "A.Md."];

const DEGREES_BY_CATEGORY: Record<string, string[]> = {
  "Teknologi & Informasi": ["S.Kom.", "S.T.", "S.Si.", "S.Tr.Kom.", "A.Md.Kom."],
  "Grafik & Desain": ["S.Ds.", "S.Sn.", "S.Tr.Ds.", "A.Md.Ds."],
  "Digital Marketing": ["S.E.", "S.M.", "S.I.Kom.", "S.A.B."],
  "Vidio & Animasi": ["S.Ds.", "S.Sn.", "S.I.Kom.", "S.Tr.Sn."],
  "Karya Tulis": ["S.S.", "S.I.Kom.", "S.Pd.", "S.Hum."],
  "Musik & Audio": ["S.Sn.", "S.Mus.", "S.Pd.", "A.Md.Sn."],
  Bisnis: ["S.E.", "S.M.", "S.Ak.", "S.A.B."],
  "Desain Interior": ["S.Ars.", "S.Ds.", "S.T.", "S.Tr.Ars."],
  "Layanan AI": ["S.Kom.", "S.T.", "S.Si.", "S.Stat."],
  "Analisa Data": ["S.Stat.", "S.Si.", "S.Kom.", "S.E."],
  Sosial: ["S.Sos.", "S.I.Kom.", "S.Psi.", "S.Pd."],
};

// Menjaga daftar tetap sinkron dengan tab kategori: kategori yang belum
// terdaftar di atas akan jatuh ke daftar umum, bukan menampilkan kosong.
export function getRelatedDegrees(category?: string): string[] {
  if (!category) return DEFAULT_RELATED_DEGREES;
  return DEGREES_BY_CATEGORY[category] ?? DEFAULT_RELATED_DEGREES;
}

/** Kategori yang belum punya daftar gelar sendiri — dipakai saat pengembangan. */
export const CATEGORIES_WITHOUT_DEGREES = DEFAULT_CATEGORIES.map((c) => c.label).filter(
  (label) => !(label in DEGREES_BY_CATEGORY),
);
