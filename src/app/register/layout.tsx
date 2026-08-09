import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar ke GraduMate",
  description: "Buat akun GraduMate baru.",
};

export default function RegisterLayout({ children }: LayoutProps<"/register">) {
  return children;
}
