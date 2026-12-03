import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Адмін-панель",
    template: "%s | Адмін",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
