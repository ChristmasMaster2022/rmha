import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Адмін-панель | Параграф",
    template: "%s | Адмін Параграф",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
