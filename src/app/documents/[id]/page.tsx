"use client";

import { use } from "react";
import { useStore } from "@/store/useStore";
import { useStoreHydration } from "@/hooks/useStoreHydration";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, ArrowRightLeft, Copy, Trash2, Calendar, FileCheck, MapPin } from "lucide-react";
import { formatCurrency, formatShortDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { PdfDownloadButton } from "@/components/documents/PdfDownloadButton";
import { cn } from "@/lib/utils";

export default function DocumentPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const isHydrated = useStoreHydration();
  const router = useRouter();
  const { documents, deleteDocument, duplicateDocument, convertPonudaToRacun } =
    useStore();
  const { id } = use(params);

  if (!isHydrated) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-slate-400 font-semibold animate-pulse">Učitavanje dokumenta...</div>
    </div>
  );

  const doc = documents.find((d) => d.id === id);

  if (!doc) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Dokument nije pronađen</h2>
          <Button onClick={() => router.push("/dashboard")} className="w-full h-12 rounded-xl bg-slate-900 font-bold">
            Povratak na nadzornu ploču
          </Button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm("Jeste li sigurni da želite obrisati ovaj dokument?")) {
      deleteDocument(doc.id);
      router.push("/dashboard");
    }
  };

  const handleDuplicate = () => {
    duplicateDocument(doc.id);
    router.push("/dashboard");
  };

  const handleConvert = () => {
    convertPonudaToRacun(doc.id);
    router.push("/dashboard");
  };

  return (
    <div className="container mx-auto px-6 py-10 max-w-5xl">
      {/* Top Header/Actions */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-10 pb-8 border-b border-slate-200">
        <div className="flex items-start gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => router.push("/dashboard")}
            className="h-11 w-11 rounded-xl bg-white border-slate-200 hover:bg-slate-50 shadow-sm"
          >
            <ArrowLeft className="h-5 w-5 text-slate-500" />
          </Button>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {doc.type === "racun" ? "Račun" : "Ponuda"} <span className="text-blue-600">#{doc.documentNumber}</span>
              </h1>
              <Badge variant="secondary" className={cn(
                "rounded-full px-2.5 py-0.5 border-none font-bold text-[11px] uppercase tracking-wider",
                doc.status === "skica" ? "bg-slate-100 text-slate-600" : 
                doc.status === "placeno" ? "bg-green-50 text-green-700" :
                "bg-blue-50 text-blue-700"
              )}>
                {doc.status}
              </Badge>
            </div>
            <p className="text-xs font-bold text-slate-400">
              Kreirano: {formatShortDate(doc.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <PdfDownloadButton doc={doc} />

          <Button
            variant="outline"
            className="h-11 px-5 font-bold rounded-xl bg-white border-slate-200 shadow-sm"
            onClick={() => router.push(`/documents/${doc.id}/edit`)}
          >
            <Edit className="mr-2 h-4 w-4" /> Uredi
          </Button>

          {doc.type === "ponuda" && (
            <Button 
              className="h-11 px-5 font-bold rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
              onClick={handleConvert}
            >
              <ArrowRightLeft className="mr-2 h-4 w-4" /> Pretvori u račun
            </Button>
          )}

          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-11 w-11 rounded-xl bg-white border-slate-200 shadow-sm"
              onClick={handleDuplicate} 
              title="Dupliciraj"
            >
              <Copy className="h-4 w-4 text-slate-500" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-xl bg-white border-slate-200 text-red-500 hover:bg-red-50 hover:border-red-100 shadow-sm"
              onClick={handleDelete}
              title="Obriši"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* The actual Document Sheet */}
      <div className="bg-white border border-slate-200 p-8 md:p-14 mb-20 rounded-[2rem] shadow-2xl shadow-slate-200/50 relative overflow-hidden">
        {/* Subtle background motif */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 -rotate-45 translate-x-24 -translate-y-24 rounded-full opacity-50" />
        
        {/* Document Header */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16 relative z-10">
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-2 uppercase">
                {doc.type === "ponuda" ? "Ponuda" : "Račun"}
              </h2>
              <div className="flex items-center gap-4 text-lg font-bold text-slate-500">
                <span>Broj dokumenta:</span>
                <span className="text-slate-900">{doc.documentNumber}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-slate-300" />
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Datum izdavanja</p>
                  <p className="font-bold text-slate-700">{formatShortDate(doc.issueDate)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-slate-300" />
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Datum dospijeća</p>
                  <p className="font-bold text-red-600">{formatShortDate(doc.dueDate)}</p>
                </div>
              </div>
              {doc.model && doc.referenceNumber && (
                <div className="flex items-center gap-3 sm:col-span-2 pt-2">
                  <FileCheck className="h-4 w-4 text-slate-300" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Poziv na broj / Model</p>
                    <p className="font-mono font-bold text-slate-900 bg-slate-50 px-2 py-0.5 rounded-md inline-block">{doc.model} {doc.referenceNumber}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="md:text-right bg-slate-50 p-6 rounded-2xl border border-slate-100 self-stretch md:self-auto min-w-[300px]">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Izdavatelj</p>
            <div className="space-y-1">
              <h4 className="font-black text-xl text-slate-900 tracking-tight uppercase leading-snug">
                {doc.issuer.name}
              </h4>
              <div className="text-sm font-semibold text-slate-500 space-y-0.5 leading-relaxed">
                <p>{doc.issuer.address}</p>
                <p>{doc.issuer.city}</p>
                <div className="pt-3 flex md:justify-end gap-2 text-slate-700 text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-[9px] mt-1">OIB</span> {doc.issuer.oib}
                </div>
                <div className="flex md:justify-end gap-2 text-slate-900 font-bold text-sm bg-blue-50/50 p-2 rounded-lg mt-2 -mr-2">
                  <span className="text-blue-500 font-black uppercase text-[9px] mt-1.5">IBAN</span> {doc.issuer.iban}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Section */}
        <div className="bg-white border-2 border-slate-100 p-8 rounded-2xl mb-12 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Klijent / Primatelj</p>
              <h3 className="font-black text-2xl text-slate-900 tracking-tight uppercase">
                {doc.client.name}
              </h3>
              <div className="flex items-center gap-2 text-slate-500 font-medium">
                <MapPin className="h-3.5 w-3.5 opacity-40" />
                <span>{doc.client.address}, {doc.client.city}</span>
              </div>
            </div>
            {doc.client.oib && (
              <div className="bg-slate-50 px-5 py-3 rounded-xl border border-slate-200/50">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 text-center">Identifikator OIB</p>
                <p className="font-mono text-lg font-bold text-slate-900">{doc.client.oib}</p>
              </div>
            )}
          </div>
        </div>

        {/* Table / Items */}
        <div className="mb-12 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50/50">
                <th className="py-4 px-6 font-black uppercase text-[10px] tracking-widest text-slate-500 text-left">
                  Sadržaj stavke / Opis usluge
                </th>
                <th className="py-4 px-6 font-black uppercase text-[10px] tracking-widest text-slate-500 text-center w-24">
                  Kol.
                </th>
                <th className="py-4 px-6 font-black uppercase text-[10px] tracking-widest text-slate-500 text-right w-36">
                  Cijena
                </th>
                {doc.issuer.inVatSystem && (
                  <th className="py-4 px-6 font-black uppercase text-[10px] tracking-widest text-slate-500 text-center w-24">
                    PDV %
                  </th>
                )}
                <th className="py-4 px-6 font-black uppercase text-[10px] tracking-widest text-slate-500 text-right w-40">
                  Iznos
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doc.items.map((item, idx) => {
                const rowSubtotal = item.quantity * item.unitPrice;
                const rowTotal = doc.issuer.inVatSystem
                  ? rowSubtotal * (1 + item.vatRate / 100)
                  : rowSubtotal;
                return (
                  <tr key={idx} className="group hover:bg-slate-50/30 transition-all">
                    <td className="py-6 px-6 text-sm font-semibold text-slate-700 leading-relaxed max-w-md">
                      {item.description}
                    </td>
                    <td className="py-6 px-6 text-center tabular-nums">
                      <span className="font-bold text-slate-900">{item.quantity}</span>
                      <span className="text-[10px] text-slate-400 font-bold block mt-0.5">{item.unit}</span>
                    </td>
                    <td className="py-6 px-6 text-right font-bold text-slate-900 tabular-nums">
                      {formatCurrency(item.unitPrice)}
                    </td>
                    {doc.issuer.inVatSystem && (
                      <td className="py-6 px-6 text-center font-bold text-slate-500 tabular-nums">
                        {item.vatRate}%
                      </td>
                    )}
                    <td className="py-6 px-6 text-right font-black text-slate-900 tabular-nums">
                      {formatCurrency(rowTotal)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Finals Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mt-12 border-t border-slate-100 pt-12">
          {/* Notes area */}
          <div className="flex-1 w-full max-w-lg">
            {doc.note ? (
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 border-l-4 border-l-blue-600">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Napomena</p>
                <p className="text-sm font-medium text-slate-600 leading-relaxed italic">
                  &quot;{doc.note}&quot;
                </p>
              </div>
            ) : (
              <div className="h-full border-2 border-dashed border-slate-100 rounded-2xl flex items-center justify-center py-10">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">Nema dodatnih napomena</p>
              </div>
            )}
            {!doc.issuer.inVatSystem && (
              <div className="mt-6 p-4 rounded-xl bg-blue-50/50 border border-blue-100 border-l-4 border-l-blue-400">
                <p className="text-xs font-bold text-blue-800 tracking-tight leading-relaxed">
                  Plaćanja PDV-a oslobođeno temeljem čl. 90. Zakona o PDV-u.
                </p>
              </div>
            )}
          </div>

          {/* Detailed Totals */}
          <div className="w-full md:w-80 bg-slate-900 text-white p-8 rounded-3xl shadow-xl shadow-slate-900/20">
            <div className="space-y-3 pb-6 border-b border-white/10">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Osnovica</span>
                <span className="font-bold tabular-nums text-sm">{formatCurrency(doc.subtotal)}</span>
              </div>
              {doc.issuer.inVatSystem && (
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Porez PDV</span>
                  <span className="font-bold tabular-nums text-sm">{formatCurrency(doc.vatTotal)}</span>
                </div>
              )}
            </div>
            <div className="pt-6">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-2">UKUPNO ZA UPLATU</p>
              <div className="text-4xl font-black tracking-tighter tabular-nums leading-none">
                {formatCurrency(doc.total)}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Authentication */}
        <div className="mt-20 pt-8 border-t border-slate-100 flex justify-end opacity-40">
          <div className="text-[8px] font-black uppercase tracking-[0.4em] font-mono whitespace-nowrap">
            SECURE-AUTH-TOKEN: {doc.id.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}
