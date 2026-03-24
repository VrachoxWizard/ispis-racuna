# 🧾 BrzaPonuda

**Izradi profesionalan račun u tren oka.**

BrzaPonuda je besplatan alat napravljen za male obrtnike i poduzetnike u Hrvatskoj — vodoinstalateri, parketari, roletari, dizajneri, konzultanti i svi koji trebaju izdavati račune brzo i bez komplikacija.

---

## ✨ Značajke

- **Brza izrada** — Kreiraj račun ili ponudu u manje od 2 minute
- **PDF export** — Preuzmi profesionalno oblikovan PDF, spreman za slanje e-mailom ili WhatsAppom
- **Lokalno spremanje** — Tvoji podaci ostaju na tvom uređaju. Nema slanja na server
- **Hrvatski standardi** — Prilagođeno hrvatskim poreznim propisima (OIB, PDV, IBAN)
- **Upravljanje statusom** — Prati svoje dokumente: skica, poslano, plaćeno, kasni
- **Ponuda → Račun** — Pretvori ponudu u račun jednim klikom
- **Besplatno** — 3 računa mjesečno besplatno, bez registracije

---

## 🛠 Tech Stack

| Dio | Tehnologija |
|-----|-------------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Jezik | TypeScript |
| Stilovi | Tailwind CSS v4 |
| Komponente | [shadcn/ui](https://ui.shadcn.com/) |
| State | [Zustand](https://zustand.docs.pmnd.rs/) (persist u localStorage) |
| Forme | React Hook Form + Zod validacija |
| PDF | [@react-pdf/renderer](https://react-pdf.org/) |

---

## 🚀 Pokretanje

```bash
# Kloniraj repozitorij
git clone https://github.com/VrachoxWizard/ispis-racuna.git
cd ispis-racuna

# Instaliraj ovisnosti
npm install

# Pokreni dev server
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000) u pregledniku.

---

## 📁 Struktura projekta

```
src/
├── app/                  # Next.js App Router stranice
│   ├── page.tsx          # Landing stranica
│   ├── dashboard/        # Nadzorna ploča
│   ├── settings/         # Postavke obrta
│   └── documents/        # Kreiranje, pregled i uređivanje
├── components/
│   ├── ui/               # shadcn/ui komponente
│   ├── documents/        # DocumentForm, InvoicePDF, DocumentPreview
│   └── layout/           # Navbar
├── store/                # Zustand store (useStore.ts)
├── lib/                  # Pomoćne funkcije (format, utils)
└── hooks/                # Custom React hookovi
```

---

## 📝 Kako koristiti

1. **Postavke** — Unesite podatke o svom obrtu (naziv, OIB, IBAN, kontakt)
2. **Novi dokument** — Kliknite "Novi račun" ili "Nova ponuda"
3. **Popunite** — Unesite podatke o klijentu i stavke usluga
4. **Spremite** — Dokument se sprema lokalno i vidljiv je na nadzornoj ploči
5. **PDF** — Preuzmite profesionalni PDF iz pregleda dokumenta

---

## 📄 Licenca

MIT — slobodno koristite i prilagodite za vlastite potrebe.

---

Napravljeno s ❤️ za pouzdane majstore i poduzetnike.
