import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nadzorna ploča",
  description: "Upravljajte ponudama i računima na jednom mjestu. Pregled, filtriranje i upravljanje statusom dokumenata.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
