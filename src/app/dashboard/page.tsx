"use client";

import { useStore } from "@/store/useStore";
import { useStoreHydration } from "@/hooks/useStoreHydration";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatShortDate } from "@/lib/format";
import {
  Plus,
  FileText,
  Trash2,
  Copy,
  Eye,
  Search,
  ChevronRight,
  TrendingUp,
  Clock,
  Receipt,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const isHydrated = useStoreHydration();
  const router = useRouter();
  const {
    documents,
    deleteDocument,
    duplicateDocument,
    convertPonudaToRacun,
    updateDocument,
  } = useStore();
  const [filterType, setFilterType] = useState<"all" | "ponuda" | "racun">("all");
  const [search, setSearch] = useState("");

  if (!isHydrated)
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-slate-400 font-semibold animate-pulse">Učitavanje podataka...</div>
      </div>
    );

  const filteredDocs = documents
    .filter((doc) => filterType === "all" || doc.type === filterType)
    .filter(
      (doc) =>
        doc.documentNumber.toLowerCase().includes(search.toLowerCase()) ||
        doc.client.name.toLowerCase().includes(search.toLowerCase()),
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  // Stats
  const totalRevenue = documents.reduce((sum, d) => sum + d.total, 0);
  const totalDocs = documents.length;
  const pendingDocs = documents.filter((d) => d.status === "poslano" || d.status === "skica").length;

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      skica: "bg-slate-50 text-slate-600 border border-slate-200/60",
      poslano: "bg-blue-50 text-blue-700 border border-blue-200/60",
      placeno: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
      kasni: "bg-red-50 text-red-700 border border-red-200/60",
    };
    const labels: Record<string, string> = {
      skica: "Skica",
      poslano: "Poslano",
      placeno: "Plaćeno",
      kasni: "Kasni",
    };
    return (
      <Badge variant="secondary" className={cn("px-2.5 py-0.5 rounded-full border-none", styles[status] || "")}>
        {labels[status] || status}
      </Badge>
    );
  };

  const createNew = (type: "ponuda" | "racun") => {
    router.push(`/documents/new?type=${type}`);
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Dobro jutro";
    if (hour < 18) return "Dobar dan";
    return "Dobra večer";
  };

  return (
    <div className="container mx-auto max-w-6xl px-6 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 animate-[fade-slide-up_0.5s_ease-out]">
        <div>
          <p className="text-sm font-semibold text-blue-600/80 mb-1">{greeting()} 👋</p>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Nadzorna ploča</h1>
          <p className="text-slate-400 mt-1 font-medium text-sm">
            Upravljaj svojim ponudama i računima na jednom mjestu.
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Button onClick={() => createNew("ponuda")} variant="outline" className="flex-1 md:flex-none h-11 px-5 font-bold rounded-xl active:scale-95 transition-all bg-white/80 backdrop-blur-sm border-slate-200/80">
            <Plus className="mr-2 h-4 w-4" /> Nova ponuda
          </Button>
          <Button onClick={() => createNew("racun")} className="flex-1 md:flex-none h-11 px-5 font-bold rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-600/15">
            <Plus className="mr-2 h-4 w-4" /> Novi račun
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 animate-[fade-slide-up_0.5s_ease-out_0.08s_backwards]">
        {[
          {
            icon: TrendingUp,
            iconBg: "bg-emerald-50",
            iconColor: "text-emerald-600",
            label: "Ukupni prihod",
            value: formatCurrency(totalRevenue),
            accent: "border-l-emerald-400",
          },
          {
            icon: Receipt,
            iconBg: "bg-blue-50",
            iconColor: "text-blue-600",
            label: "Izdani dokumenti",
            value: totalDocs.toString(),
            accent: "border-l-blue-400",
          },
          {
            icon: Clock,
            iconBg: "bg-amber-50",
            iconColor: "text-amber-600",
            label: "Na čekanju",
            value: pendingDocs.toString(),
            accent: "border-l-amber-400",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className={cn(
              "bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100/80 p-5 flex items-center gap-4 border-l-[3px] shadow-sm",
              stat.accent
            )}
          >
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.iconBg)}>
              <stat.icon className={cn("h-5 w-5", stat.iconColor)} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-extrabold text-slate-900 tabular-nums tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6 justify-between items-center bg-white/70 backdrop-blur-sm p-2 rounded-2xl border border-slate-100/80 shadow-sm animate-[fade-slide-up_0.5s_ease-out_0.14s_backwards]">
        <Tabs
          value={filterType}
          onValueChange={(v) => setFilterType(v as "all" | "ponuda" | "racun")}
          className="w-full lg:w-auto"
        >
          <TabsList className="bg-slate-50/50 p-1 h-11 border border-slate-100 rounded-xl">
            <TabsTrigger value="all" className="rounded-lg font-bold text-sm px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">Svi</TabsTrigger>
            <TabsTrigger value="ponuda" className="rounded-lg font-bold text-sm px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">Ponude</TabsTrigger>
            <TabsTrigger value="racun" className="rounded-lg font-bold text-sm px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">Računi</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full lg:max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <Input
            placeholder="Pretraži klijenta ili broj dokumenta..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 pl-11 bg-slate-50/50 border-slate-100 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-400 transition-all font-medium"
          />
        </div>
      </div>

      {/* Content */}
      {filteredDocs.length === 0 ? (
        <div className="text-center py-24 bg-white/70 backdrop-blur-sm rounded-[2rem] border border-slate-100/80 shadow-sm animate-[fade-slide-up_0.5s_ease-out_0.2s_backwards]">
          <div className="w-20 h-20 bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner">
            <FileText className="h-10 w-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            Još nemate dokumenata
          </h3>
          <p className="text-slate-400 mb-8 max-w-sm mx-auto font-medium leading-relaxed text-sm">
            Vaša arhiva je prazna. Izradite prvu ponudu ili račun kako biste započeli.
          </p>
          <div className="flex justify-center gap-3">
            <Button onClick={() => createNew("ponuda")} variant="outline" className="font-bold h-11 rounded-xl px-6 bg-white border-slate-200">
              Nova ponuda
            </Button>
            <Button onClick={() => createNew("racun")} className="font-bold h-11 rounded-xl px-8 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/15">
              Novi račun
            </Button>
          </div>
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden animate-[fade-slide-up_0.5s_ease-out_0.2s_backwards]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 text-slate-500 border-b border-slate-100">
                  <th className="py-3.5 px-6 text-[10px] font-bold uppercase tracking-widest">Dokument</th>
                  <th className="py-3.5 px-6 text-[10px] font-bold uppercase tracking-widest">Klijent</th>
                  <th className="py-3.5 px-6 text-[10px] font-bold uppercase tracking-widest text-center">Datum</th>
                  <th className="py-3.5 px-6 text-[10px] font-bold uppercase tracking-widest text-right">Iznos</th>
                  <th className="py-3.5 px-6 text-[10px] font-bold uppercase tracking-widest text-center">Status</th>
                  <th className="py-3.5 px-6 text-[10px] font-bold uppercase tracking-widest text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredDocs.map((doc) => (
                  <tr
                    key={doc.id}
                    className="hover:bg-blue-50/30 transition-all duration-150 group border-l-2 border-l-transparent hover:border-l-blue-400"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-9 h-9 rounded-xl flex items-center justify-center font-bold text-[10px] uppercase transition-all",
                          doc.type === "racun" ? "bg-slate-900 text-white" : "bg-blue-100 text-blue-700"
                        )}>
                          {doc.type === "racun" ? "RA" : "PO"}
                        </div>
                        <div>
                          <Link
                            href={`/documents/${doc.id}`}
                            className="font-bold text-slate-900 hover:text-blue-600 transition-colors block text-sm"
                          >
                            {doc.documentNumber}
                          </Link>
                          <span className="text-[10px] font-semibold text-slate-400">
                            ID: {doc.id.slice(0, 8)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-semibold text-slate-700 text-sm">{doc.client.name}</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-slate-500 font-medium text-xs">
                        {formatShortDate(doc.issueDate)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="font-extrabold text-slate-900 tabular-nums text-sm">
                        {formatCurrency(doc.total)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="outline-none cursor-pointer hover:opacity-80 transition-opacity">
                          {getStatusBadge(doc.status)}
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="center" className="rounded-xl border border-slate-100 p-1 bg-white shadow-xl">
                          {[
                            { id: "skica", label: "Skica" },
                            { id: "poslano", label: "Poslano" },
                            { id: "placeno", label: "Plaćeno" },
                            { id: "kasni", label: "Kasni" }
                          ].map((s) => (
                            <DropdownMenuItem
                              key={s.id}
                              className="font-bold text-xs px-4 py-2 hover:bg-blue-50 rounded-lg cursor-pointer transition-colors"
                              onClick={() => updateDocument(doc.id, { status: s.id as any })}
                            >
                              {s.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                          onClick={() => router.push(`/documents/${doc.id}`)}
                          title="Pregledaj"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                          onClick={() => duplicateDocument(doc.id)}
                          title="Dupliciraj"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger className="h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="p-2 rounded-xl border border-slate-200">
                            <p className="text-[10px] font-bold text-slate-400 mb-2 px-2">Jeste li sigurni?</p>
                            <DropdownMenuItem 
                              className="bg-red-600 text-white hover:bg-red-700 font-bold text-xs rounded-lg justify-center py-2"
                              onClick={() => deleteDocument(doc.id)}
                            >
                              Obriši dokument
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-lg text-blue-600 bg-blue-50/70 hover:bg-blue-100 ml-0.5"
                          onClick={() => router.push(`/documents/${doc.id}/edit`)}
                          title="Uredi"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
