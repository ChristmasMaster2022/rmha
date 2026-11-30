import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Адмін-панель | RMHA",
    template: "%s | Адмін RMHA",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
