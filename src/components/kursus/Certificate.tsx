"use client";

import { motion } from "framer-motion";

/** Shown once a course is completed (video watched / quiz passed / article marked done). */
export default function Certificate({
  studentName,
  courseTitle,
  completedAt,
}: {
  studentName: string;
  courseTitle: string;
  completedAt: string;
}) {
  const formattedDate = new Date(completedAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl border-2 border-[#2FBAEF] bg-white p-8 text-center shadow-sm print:border print:shadow-none"
      style={{ backgroundImage: "radial-gradient(circle at top right, rgba(60,215,254,0.08), transparent 60%)" }}
    >
      <p className="text-[13px] font-semibold tracking-[0.2em] text-[#0C79E6] uppercase">Sertifikat Penyelesaian</p>
      <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[26px] font-extrabold text-[#12161c]">
        {studentName}
      </h2>
      <p className="mt-2 text-[14px] text-[#667085]">telah berhasil menyelesaikan kursus</p>
      <p className="mt-1 text-[18px] font-bold text-[#0C79E6]">{courseTitle}</p>
      <p className="mt-4 text-[12.5px] text-[#9ca3af]">Diterbitkan {formattedDate} · GraduMate</p>

      <button
        type="button"
        onClick={() => window.print()}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#0C79E6] px-5 py-2 text-[13px] font-semibold text-[#0C79E6] transition-colors hover:bg-[#0C79E6]/5 print:hidden"
      >
        Cetak / Simpan sebagai PDF
      </button>
    </motion.div>
  );
}
