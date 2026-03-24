"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { documentSchema, AppDocument } from "@/lib/types";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, Plus, ArrowLeft, Save, Building2, User2, ListTodo, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Props {
  initialData?: AppDocument;
  type: "ponuda" | "racun";
}

export function DocumentForm({ initialData, type }: Props) {
  const router = useRouter();
  const {
    businessProfile,
    addDocument,
    updateDocument,
    documents,
    savedClients,
    addClient,
  } = useStore();

  const [selectedClient, setSelectedClient] = useState<string>("new");

  const getDefaultNumber = () => {
    if (initialData) return initialData.documentNumber;
    const prefix = type === "ponuda" ? "P" : "R";
    const year = new Date().getFullYear().toString();

    const sameYearDocs = documents.filter(
      (d) => d.type === type && d.createdAt.startsWith(year),
    );

    let maxNumber = 0;
    sameYearDocs.forEach((d) => {
      const parts = d.documentNumber.split("-");
      if (parts.length >= 3) {
        const num = parseInt(parts[parts.length - 1], 10);
        if (!isNaN(num) && num > maxNumber) {
          maxNumber = num;
        }
      }
    });

    return `${prefix}-${year}-${(maxNumber + 1).toString().padStart(3, "0")}`;
  };

  const defaultValues: Partial<AppDocument> = initialData || {
    id: crypto.randomUUID(),
    type,
    status: "skica",
    documentNumber: getDefaultNumber(),
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    issuer: businessProfile || {
      id: crypto.randomUUID(),
      name: "",
      oib: "",
      address: "",
      city: "",
      iban: "",
      inVatSystem: false,
      defaultVatRate: 25,
    },
    client: {
      name: "",
      oib: "",
      address: "",
      city: "",
      email: "",
    },
    items: [
      {
        id: crypto.randomUUID(),
        description: "",
        quantity: 1,
        unit: "kom",
        unitPrice: 0,
        vatRate: businessProfile?.inVatSystem ? 25 : 0,
      },
    ],
    subtotal: 0,
    vatTotal: 0,
    total: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const form = useForm<AppDocument>({
    resolver: zodResolver(documentSchema),
    defaultValues: defaultValues as AppDocument,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const items = form.watch("items");
  const inVatSystem = form.watch("issuer.inVatSystem");

  useEffect(() => {
    let subtotal = 0;
    let vatTotal = 0;

    items?.forEach((item) => {
      const lineTotal = (item.quantity || 0) * (item.unitPrice || 0);
      subtotal += lineTotal;
      if (inVatSystem) {
        vatTotal += lineTotal * ((item.vatRate || 0) / 100);
      }
    });

    form.setValue("subtotal", subtotal);
    form.setValue("vatTotal", vatTotal);
    form.setValue("total", subtotal + vatTotal);
  }, [items, inVatSystem, form]);

  const handleClientSelect = (clientId: string) => {
    setSelectedClient(clientId);
    if (clientId === "new") {
      form.setValue("client", {
        name: "",
        oib: "",
        address: "",
        city: "",
        email: "",
      });
    } else {
      const client = savedClients.find((c) => c.id === clientId);
      if (client) {
        form.setValue("client", client);
      }
    }
  };

  const onSubmit = (data: AppDocument) => {
    if (selectedClient === "new" && data.client && data.client.name) {
      const exists = savedClients.some(
        (c) =>
          c.name.toLowerCase() === data.client.name.toLowerCase() ||
          (c.oib && data.client.oib && c.oib === data.client.oib),
      );
      if (!exists) {
        addClient({
          ...data.client,
          id: crypto.randomUUID(),
        });
      }
    }

    if (initialData) {
      updateDocument(data.id, data);
    } else {
      addDocument(data);
    }
    router.push(`/documents/${data.id}`);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 pb-32 max-w-5xl mx-auto px-4 sm:px-6 py-6">
      {/* Sticky Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between sticky top-[65px] bg-white/85 backdrop-blur-xl z-40 py-4 px-6 -mx-4 sm:-mx-6 border-b border-slate-200/60 shadow-sm gap-4 rounded-b-2xl">
        <Button 
          variant="outline" 
          type="button" 
          onClick={() => router.back()}
          className="font-bold h-11 rounded-xl bg-white"
        >
          <ArrowLeft className="mr-2 h-4 w-4 text-slate-400" /> Odustani
        </Button>
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Ukupno za naplatu</span>
            <div className="text-2xl font-black text-slate-900 tabular-nums">
              {formatCurrency(form.watch("total") || 0)}
            </div>
          </div>
          <Button 
            type="submit" 
            className="h-11 px-8 font-bold rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/15 active:scale-[0.97] transition-all"
          >
            <Save className="mr-2.5 h-4 w-4" /> Spremi {type === "ponuda" ? "ponudu" : "račun"}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 pt-6">
        {/* Document Info */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-100/80 shadow-sm space-y-6 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900">Osnovne informacije</h3>
          </div>
          
          <div className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Broj dokumenta</Label>
              <Input 
                {...form.register("documentNumber")} 
                className="h-11 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 font-semibold"
              />
              {form.formState.errors.documentNumber && (
                <p className="text-xs font-bold text-red-500 mt-1">
                  {form.formState.errors.documentNumber.message}
                </p>
              )}
            </div>
            
            {type === "racun" && (
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Model i poziv na broj</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="HR00"
                    className="w-1/4 h-11 rounded-xl border-slate-200 font-semibold"
                    {...form.register("model")}
                  />
                  <Input
                    placeholder="Poziv na broj"
                    className="flex-1 h-11 rounded-xl border-slate-200 font-semibold"
                    {...form.register("referenceNumber")}
                  />
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Datum izdavanja</Label>
                <Input 
                  type="date" 
                  {...form.register("issueDate")} 
                  className="h-11 rounded-xl border-slate-200 font-semibold appearance-none"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Datum dospijeća</Label>
                <Input 
                  type="date" 
                  {...form.register("dueDate")} 
                  className="h-11 rounded-xl border-slate-200 font-semibold appearance-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Client Info */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-100/80 shadow-sm space-y-6 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <User2 className="h-5 w-5 text-indigo-600" />
              </div>
              <h3 className="font-bold text-slate-900">Podaci o klijentu</h3>
            </div>
            {savedClients.length > 0 && (
              <select
                className="text-[10px] font-bold uppercase tracking-widest border border-slate-200 rounded-lg p-1.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedClient}
                onChange={(e) => handleClientSelect(e.target.value)}
              >
                <option value="new">+ Novi klijent</option>
                {savedClients.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            )}
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Naziv klijenta *</Label>
              <Input 
                {...form.register("client.name")} 
                className="h-11 rounded-xl border-slate-200 font-semibold"
                placeholder="Ime i prezime ili naziv tvrtke"
              />
              {form.formState.errors.client?.name && (
                <p className="text-xs font-bold text-red-500 mt-1">
                  {form.formState.errors.client.name.message}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">OIB (opcionalno)</Label>
                <Input 
                  {...form.register("client.oib")} 
                  className="h-11 rounded-xl border-slate-200 font-semibold"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email (opcionalno)</Label>
                <Input 
                  type="email" 
                  {...form.register("client.email")} 
                  className="h-11 rounded-xl border-slate-200 font-semibold"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Adresa *</Label>
                <Input 
                  {...form.register("client.address")} 
                  className="h-11 rounded-xl border-slate-200 font-semibold"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Grad i poštanski broj *</Label>
                <Input 
                  {...form.register("client.city")} 
                  className="h-11 rounded-xl border-slate-200 font-semibold"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items Section */}
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-100/80 shadow-sm space-y-6 hover:shadow-md transition-shadow duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-emerald-50 rounded-lg">
            <ListTodo className="h-5 w-5 text-emerald-600" />
          </div>
          <h3 className="font-bold text-slate-900">Stavke i usluge</h3>
        </div>

        <div className="space-y-4">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 bg-slate-50 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400">
            <div className="col-span-5">Opis usluge / proizvoda</div>
            <div className="col-span-1 text-center">Kol.</div>
            <div className="col-span-1 text-center">JM</div>
            <div className="col-span-2 text-right">Cijena (EUR)</div>
            {inVatSystem && <div className="col-span-1 text-right">PDV %</div>}
            <div className={`text-right ${inVatSystem ? "col-span-1" : "col-span-2"}`}>Iznos</div>
            <div className="col-span-1"></div>
          </div>

          <div className="divide-y divide-slate-100">
            {fields.map((field, index) => {
              const qty = items?.[index]?.quantity || 0;
              const price = items?.[index]?.unitPrice || 0;
              const vat = items?.[index]?.vatRate || 0;
              const rowSubtotal = qty * price;
              const rowTotal = inVatSystem ? rowSubtotal * (1 + vat / 100) : rowSubtotal;

              return (
                <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 md:py-3 items-start md:items-center px-2 group relative">
                  {/* Row number */}
                  <div className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-100 items-center justify-center">
                    <span className="text-[9px] font-bold text-slate-400">{index + 1}</span>
                  </div>
                  <div className="md:col-span-5 space-y-1">
                    <span className="md:hidden text-[10px] font-bold uppercase text-slate-400">Opis</span>
                    <Input
                      placeholder="npr. Vodoinstalaterski radovi"
                      {...form.register(`items.${index}.description`)}
                      className="h-10 rounded-lg border-slate-100 focus:bg-slate-50 transition-all font-medium"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-2 md:col-span-2 gap-2">
                    <div className="space-y-1">
                      <span className="md:hidden text-[10px] font-bold uppercase text-slate-400">Kol.</span>
                      <Input
                        type="number"
                        step="0.01"
                        {...form.register(`items.${index}.quantity`, { valueAsNumber: true })}
                        className="h-10 rounded-lg border-slate-100 text-center font-semibold"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="md:hidden text-[10px] font-bold uppercase text-slate-400">JM</span>
                      <Input 
                        {...form.register(`items.${index}.unit`)} 
                        className="h-10 rounded-lg border-slate-100 text-center font-medium text-slate-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <span className="md:hidden text-[10px] font-bold uppercase text-slate-400">Cijena</span>
                    <Input
                      type="number"
                      step="0.01"
                      className="h-10 rounded-lg border-slate-100 text-right font-semibold"
                      {...form.register(`items.${index}.unitPrice`, { valueAsNumber: true })}
                    />
                  </div>

                  {inVatSystem && (
                    <div className="space-y-1 md:col-span-1">
                      <span className="md:hidden text-[10px] font-bold uppercase text-slate-400">PDV %</span>
                      <Input
                        type="number"
                        className="h-10 rounded-lg border-slate-100 text-right font-semibold"
                        {...form.register(`items.${index}.vatRate`, { valueAsNumber: true })}
                      />
                    </div>
                  )}

                  <div className={`text-right font-bold text-slate-900 tabular-nums ${inVatSystem ? "md:col-span-1" : "md:col-span-2"}`}>
                    {formatCurrency(rowTotal)}
                  </div>

                  <div className="md:col-span-1 flex justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => remove(index)}
                      className="text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full h-11 border-dashed border-2 border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 rounded-xl transition-all font-bold"
            onClick={() =>
              append({
                id: crypto.randomUUID(),
                description: "",
                quantity: 1,
                unit: "kom",
                unitPrice: 0,
                vatRate: inVatSystem ? 25 : 0,
              })
            }
          >
            <Plus className="mr-2 h-4 w-4" /> Dodaj novu stavku
          </Button>
        </div>

        {/* Calculations */}
        <div className="flex justify-end pt-8">
          <div className="w-full max-w-sm bg-slate-50/50 p-6 rounded-2xl border border-slate-100 space-y-4">
            <div className="flex justify-between items-center text-sm font-semibold text-slate-500">
              <span>Osnovica (neto)</span>
              <span className="text-slate-900 tabular-nums">{formatCurrency(form.watch("subtotal") || 0)}</span>
            </div>
            {inVatSystem && (
              <div className="flex justify-between items-center text-sm font-semibold text-slate-500 pb-4 border-b border-slate-200">
                <span>Ukupni PDV</span>
                <span className="text-slate-900 tabular-nums">{formatCurrency(form.watch("vatTotal") || 0)}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-2">
              <span className="text-base font-extrabold text-slate-900 uppercase tracking-tight">Ukupno za naplatu</span>
              <span className="text-2xl font-black text-blue-600 tabular-nums">
                {formatCurrency(form.watch("total") || 0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Note Section */}
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-100/80 shadow-sm space-y-6 hover:shadow-md transition-shadow duration-300">
        <div className="flex items-center gap-3">
          <h3 className="font-bold text-slate-900">Napomena i plaćanje</h3>
        </div>
        <Textarea
          placeholder="Unesite dodatne napomene (npr. Podaci o plaćanju, garancija...)"
          className="min-h-[140px] rounded-xl border-slate-200 font-medium p-4 focus:ring-4 focus:ring-blue-500/5"
          {...form.register("note")}
        />
        {!inVatSystem && (
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 border-l-4 border-l-amber-400">
            <p className="text-xs font-bold text-amber-800 leading-relaxed">
              Niste u sustavu PDV-a. Na dokumentu će automatski biti ispisana zakonska napomena: <br />
              <span className="italic opacity-80">&quot;Plaćanja PDVa oslobođeno temeljem čl. 90. Zakona o PDV-u.&quot;</span>
            </p>
          </div>
        )}
      </div>

      <div className="flex justify-center sm:justify-end gap-4 mt-12 pb-20">
        <Button 
          type="submit" 
          className="w-full sm:w-auto h-14 px-12 font-extrabold text-lg rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-600/15 active:scale-[0.97] transition-all"
        >
          Spremi {type === "ponuda" ? "ponudu" : "račun"}
        </Button>
      </div>
    </form>
  );
}
