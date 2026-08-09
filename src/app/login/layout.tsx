import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk ke GraduMate",
  description: "Masuk ke akun GraduMate Anda.",
};

export default function LoginLayout({ children }: LayoutProps<"/login">) {
  return children;
}
