import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "BrzaPonuda | Napravite ponude i račune za par minuta",
    template: "%s | BrzaPonuda",
  },
  description:
    "Besplatan alat za male obrtnike i poduzetnike u Hrvatskoj. Izradite profesionalne ponude i račune brzo, jednostavno i lokalno — bez registracije.",
  keywords: ["račun", "ponuda", "obrt", "faktura", "Hrvatska", "PDF", "besplatno", "mali obrtnik", "poduzetnik"],
  authors: [{ name: "BrzaPonuda" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "BrzaPonuda — Profesionalni računi za male obrtnike",
    description: "Izradite račun dok ste još kod klijenta. Besplatno za 3 računa mjesečno.",
    type: "website",
    locale: "hr_HR",
    siteName: "BrzaPonuda",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${inter.variable} font-sans antialiased bg-slate-50 text-slate-900`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1 w-full flex flex-col">{children}</main>
      </body>
    </html>
  );
}
