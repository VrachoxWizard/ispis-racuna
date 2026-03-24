import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Zap, Shield, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Izradite profesionalne račune za par minuta",
  description: "Besplatan alat za male obrtnike i poduzetnike. Izradite ponude i račune brzo, jednostavno i lokalno — prilagođeno hrvatskim propisima.",
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Warm gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-amber-100/20 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              {/* Version badge */}
              <div className="inline-flex items-center gap-2 bg-blue-50/80 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-bold mb-8 border border-blue-100/60 backdrop-blur-sm animate-[fade-slide-up_0.5s_ease-out]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Verzija 1.0 — Brzo, Jednostavno, Lokalno
              </div>
              
              {/* Headline */}
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.08] animate-[fade-slide-up_0.6s_ease-out_0.05s_backwards]">
                Izradi profesionalan{" "}
                <span className="text-blue-600 relative">
                  račun
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-blue-200/60" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M0 8 Q50 0, 100 6 T200 4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                u tren oka.
              </h1>
              
              {/* Subtitle */}
              <p className="text-lg md:text-xl text-slate-600 max-w-xl mb-10 leading-relaxed font-medium animate-[fade-slide-up_0.6s_ease-out_0.12s_backwards]">
                Besplatan alat za <span className="text-slate-900 font-bold">male obrtnike</span>. 
                Bez kompliciranih registracija – samo tvoj posao, tvoji računi i tvoj mir.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-[fade-slide-up_0.6s_ease-out_0.18s_backwards]">
                <Link href="/dashboard" className="sm:flex-1 max-w-[240px]">
                  <Button size="lg" className="w-full h-14 text-base font-bold shadow-lg shadow-blue-600/15 bg-blue-600 hover:bg-blue-700 border-none rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/20 active:scale-[0.97]">
                    Kreni odmah
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/dashboard" className="sm:flex-1 max-w-[240px]">
                  <Button variant="outline" size="lg" className="w-full h-14 text-base font-bold bg-white/80 backdrop-blur-sm border-slate-200 hover:bg-white hover:border-slate-300 transition-all rounded-xl">
                    Nadzorna ploča
                  </Button>
                </Link>
              </div>

              {/* Trust signals */}
              <div className="mt-10 flex flex-col gap-3.5 animate-[fade-slide-up_0.6s_ease-out_0.25s_backwards]">
                {[
                  "Besplatno za 3 računa mjesečno",
                  "Podaci ostaju na tvom računalu",
                  "Prilagođeno hrvatskim propisima"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100/60 group-hover:bg-emerald-100 transition-colors">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    </div>
                    <span className="text-sm font-semibold text-slate-600">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image */}
            <div className="relative group lg:block hidden animate-[fade-slide-up_0.8s_ease-out_0.1s_backwards]">
              <div className="absolute -inset-6 bg-gradient-to-br from-blue-400/5 via-transparent to-amber-300/5 rounded-[2.5rem] blur-2xl group-hover:from-blue-400/10 group-hover:to-amber-300/10 transition-all duration-700" />
              <div className="relative bg-white p-3 rounded-[2rem] shadow-2xl shadow-slate-300/30 overflow-hidden border border-slate-100/80">
                <img 
                  src="/hero_business.png" 
                  alt="Profesionalni radni stol s tabletom i računom" 
                  className="w-full h-full object-cover rounded-[1.5rem] aspect-square"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Strip */}
      <section className="py-6 border-y border-slate-100/80 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 items-center">
            {[
              { icon: FileText, value: "3 računa/mj.", label: "potpuno besplatno" },
              { icon: Zap, value: "< 2 min", label: "za izradu računa" },
              { icon: Shield, value: "Lokalno", label: "tvoji podaci, tvoj uređaj" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-2.5 text-slate-500">
                <stat.icon className="h-4 w-4 text-blue-500/60" />
                <span className="font-extrabold text-slate-900">{stat.value}</span>
                <span className="text-xs font-semibold tracking-wide">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Zašto odabrati BrzuPonudu?</h2>
            <p className="text-slate-500 font-medium text-lg">Napravljeno s fokusom na praktičnost i brzinu koju zahtijeva terenski rad.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                iconBg: "bg-blue-50",
                iconColor: "text-blue-600",
                title: "Munjevito brzo",
                description: "Izradi račun dok si još kod klijenta. Bez nepotrebnih klikova i čekanja.",
              },
              {
                icon: Shield,
                iconBg: "bg-emerald-50",
                iconColor: "text-emerald-600",
                title: "Sigurnost podataka",
                description: "Tvoji podaci ne idu nikamo. Sve se sprema lokalno, što jamči maksimalnu privatnost.",
              },
              {
                icon: FileText,
                iconBg: "bg-violet-50",
                iconColor: "text-violet-600",
                title: "Profesionalni PDF",
                description: "Svi dokumenti su jasno strukturirani i vizualno prilagođeni za slanje na e-mail ili WhatsApp.",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-100/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 ${benefit.iconBg} flex items-center justify-center rounded-xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className={`h-6 w-6 ${benefit.iconColor}`} />
                </div>
                <h3 className="text-lg font-bold mb-2.5 text-slate-900">{benefit.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-100/80 bg-white/40 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="bg-slate-900 p-1.5 rounded-md shadow-sm">
              <ArrowRight className="h-4 w-4 text-white -rotate-45" />
            </div>
            <span className="font-bold text-lg text-slate-900 tracking-tight">BrzaPonuda</span>
          </div>
          <p className="text-slate-400 text-sm font-semibold">
            © {new Date().getFullYear()} — Izgrađeno za pouzdane majstore
          </p>
        </div>
      </footer>
    </div>
  );
}
