import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Postavke obrta",
  description: "Unesite podatke o vašem obrtu koji će se automatski pojavljivati na svim dokumentima.",
};

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
