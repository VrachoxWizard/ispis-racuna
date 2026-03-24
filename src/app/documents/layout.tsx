import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dokumenti",
  description: "Pregled, uređivanje i upravljanje ponudama i računima.",
};

export default function DocumentsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
