/**
 * Quiz question bank for `/kursus/[id]`, keyed by category so it matches
 * whichever Quiz-format course the visitor is on. Only categories that
 * currently have a Quiz-format course in `coursesData.ts` are filled in —
 * add more entries here as more Quiz courses are added.
 */

export type QuizQuestion = {
  question: string;
  options: string[];
  /** Index into `options`. */
  correctIndex: number;
};

/** Minimum correct answers (out of `QUESTIONS_PER_QUIZ`) to pass and unlock the certificate. */
export const PASSING_SCORE = 4;
export const QUESTIONS_PER_QUIZ = 5;

export const QUIZ_BY_CATEGORY: Record<string, QuizQuestion[]> = {
  "Layanan AI": [
    {
      question: "Apa itu \"prompt\" dalam konteks chatbot berbasis LLM?",
      options: [
        "Nama model AI yang digunakan",
        "Instruksi atau pertanyaan yang diberikan ke model AI",
        "Bahasa pemrograman untuk melatih AI",
        "Jenis basis data yang menyimpan jawaban AI",
      ],
      correctIndex: 1,
    },
    {
      question: "Kenapa memberi contoh (few-shot) dalam prompt bisa membantu hasil yang lebih baik?",
      options: [
        "Karena model jadi lebih cepat merespons",
        "Karena mengurangi biaya penggunaan API",
        "Karena model dapat meniru pola dari contoh yang diberikan",
        "Karena contoh otomatis tersimpan permanen di model",
      ],
      correctIndex: 2,
    },
    {
      question: "Apa fungsi utama menetapkan \"peran\" (role) di awal prompt, misalnya \"Kamu adalah seorang guru\"?",
      options: [
        "Mengunci model agar tidak bisa dipakai orang lain",
        "Mengarahkan gaya dan sudut pandang jawaban model",
        "Mempercepat proses training ulang model",
        "Menghapus riwayat percakapan sebelumnya",
      ],
      correctIndex: 1,
    },
    {
      question: "Kenapa prompt yang terlalu ambigu sering menghasilkan jawaban yang kurang relevan?",
      options: [
        "Model AI sengaja mengacak jawaban",
        "Model tidak cukup informasi untuk memahami maksud sebenarnya",
        "Model hanya bisa menjawab pertanyaan matematika",
        "Model butuh koneksi internet yang lebih cepat",
      ],
      correctIndex: 1,
    },
    {
      question: "Apa yang sebaiknya dilakukan setelah mendapat jawaban AI yang kurang tepat?",
      options: [
        "Langsung berhenti menggunakan AI",
        "Memperjelas atau menambah konteks pada prompt, lalu coba lagi",
        "Mengubah semua huruf prompt jadi kapital",
        "Menunggu update model baru dirilis",
      ],
      correctIndex: 1,
    },
  ],
  "Analisa Data": [
    {
      question: "Apa fungsi utama Pivot Table di Excel?",
      options: [
        "Membuat animasi pada grafik",
        "Merangkum dan menganalisis data besar secara interaktif",
        "Mengunci sel agar tidak bisa diedit",
        "Menerjemahkan rumus ke bahasa lain",
      ],
      correctIndex: 1,
    },
    {
      question: "Rumus mana yang biasa dipakai untuk mencari nilai berdasarkan kecocokan di kolom lain?",
      options: ["SUM", "VLOOKUP / XLOOKUP", "TODAY", "RAND"],
      correctIndex: 1,
    },
    {
      question: "Apa tujuan utama visualisasi data (grafik/chart) dalam laporan bisnis?",
      options: [
        "Membuat file Excel berukuran lebih kecil",
        "Mempercantik tampilan tanpa fungsi tambahan",
        "Membantu pembaca memahami pola/tren data lebih cepat daripada tabel angka mentah",
        "Mengganti kebutuhan analisis sama sekali",
      ],
      correctIndex: 2,
    },
    {
      question: "Kenapa penting membersihkan data (data cleaning) sebelum dianalisis?",
      options: [
        "Supaya file terlihat lebih rapi saja",
        "Data kotor/tidak konsisten bisa menghasilkan analisis yang salah",
        "Excel tidak bisa dibuka kalau data belum bersih",
        "Data cleaning wajib dilakukan oleh IT, bukan analis",
      ],
      correctIndex: 1,
    },
    {
      question: "Apa perbedaan utama antara formula relatif dan absolut (misalnya $A$1) di Excel?",
      options: [
        "Tidak ada perbedaan, keduanya sama saja",
        "Formula absolut tidak berubah referensinya saat disalin ke sel lain",
        "Formula relatif hanya bisa dipakai di Google Sheets",
        "Formula absolut hanya berlaku untuk angka desimal",
      ],
      correctIndex: 1,
    },
  ],
};

export function getQuizForCategory(category: string): QuizQuestion[] | undefined {
  return QUIZ_BY_CATEGORY[category];
}
