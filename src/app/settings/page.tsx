"use client";

import { useStore } from "@/store/useStore";
import { useStoreHydration } from "@/hooks/useStoreHydration";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { businessProfileSchema, BusinessProfile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Save, Building2, ShieldCheck, Mail, Phone, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const isHydrated = useStoreHydration();
  const { businessProfile, updateBusinessProfile } = useStore();

  const form = useForm<BusinessProfile>({
    resolver: zodResolver(businessProfileSchema),
    defaultValues: businessProfile || {
      id: crypto.randomUUID(),
      name: "",
      owner: "",
      oib: "",
      address: "",
      city: "",
      email: "",
      phone: "",
      iban: "",
      inVatSystem: false,
      defaultVatRate: 25,
    },
  });

  const onSubmit = (data: BusinessProfile) => {
    updateBusinessProfile(data);
    alert("Postavke su uspješno spremljene.");
  };

  if (!isHydrated)
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-slate-400 font-semibold animate-pulse">Učitavanje postavki...</div>
      </div>
    );

  return (
    <div className="container mx-auto px-6 py-10 max-w-4xl">
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-slate-200/60 animate-[fade-slide-up_0.5s_ease-out]">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Postavke obrta</h1>
        <p className="text-slate-400 font-medium text-sm">
          Unesite podatke koji će se automatski pojavljivati na vašim dokumentima.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 pb-20">
        {/* Business Data Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 animate-[fade-slide-up_0.5s_ease-out_0.06s_backwards]">
          <div className="bg-slate-50/50 px-8 py-4 border-b border-slate-100/60 flex items-center gap-3">
            <div className="p-1.5 bg-blue-50 rounded-md">
              <Building2 className="h-4 w-4 text-blue-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Podaci o subjektu</h2>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Naziv obrta / tvrtke *</Label>
              <Input
                {...form.register("name")}
                placeholder="Npr. Instalacije Horvat j.d.o.o."
                className="h-11 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 font-semibold"
              />
              {form.formState.errors.name && (
                <p className="text-xs font-bold text-red-500 mt-1">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">OIB *</Label>
              <Input 
                {...form.register("oib")} 
                placeholder="11-znamenkasti broj"
                className="h-11 rounded-xl border-slate-200 font-semibold"
              />
              {form.formState.errors.oib && (
                <p className="text-xs font-bold text-red-500 mt-1">{form.formState.errors.oib.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Adresa sjedišta *</Label>
              <Input 
                {...form.register("address")} 
                placeholder="Ulica i broj" 
                className="h-11 rounded-xl border-slate-200 font-semibold"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Grad i poštanski broj *</Label>
              <Input 
                {...form.register("city")} 
                placeholder="npr. 10000 Zagreb" 
                className="h-11 rounded-xl border-slate-200 font-semibold"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="h-3 w-3" /> IBAN (Račun za uplate) *
              </Label>
              <Input 
                {...form.register("iban")} 
                placeholder="HR..." 
                className="h-11 rounded-xl border-slate-200 font-bold tracking-wider"
              />
              {form.formState.errors.iban && (
                <p className="text-xs font-bold text-red-500 mt-1">{form.formState.errors.iban.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Contact Data Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 animate-[fade-slide-up_0.5s_ease-out_0.12s_backwards]">
          <div className="bg-slate-50/50 px-8 py-4 border-b border-slate-100/60 flex items-center gap-3">
            <div className="p-1.5 bg-indigo-50 rounded-md">
              <Phone className="h-4 w-4 text-indigo-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Kontakt podaci</h2>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vlasnik / Odgovorna osoba</Label>
              <Input
                {...form.register("owner")}
                placeholder="Ime i prezime"
                className="h-11 rounded-xl border-slate-200 font-semibold"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email adresa</Label>
              <Input 
                type="email" 
                {...form.register("email")} 
                placeholder="kontakt@vasa-tvrtka.hr"
                className="h-11 rounded-xl border-slate-200 font-semibold"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Broj telefona</Label>
              <Input 
                {...form.register("phone")} 
                placeholder="npr. 091 123 4567"
                className="h-11 rounded-xl border-slate-200 font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Tax Management Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100/80 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 animate-[fade-slide-up_0.5s_ease-out_0.18s_backwards]">
          <div className="bg-slate-50/50 px-8 py-4 border-b border-slate-100/60 flex items-center gap-3">
            <div className="p-1.5 bg-emerald-50 rounded-md">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Porezni status</h2>
          </div>
          
          <div className="p-8 space-y-6">
            <div className={cn(
              "flex items-center space-x-4 p-4 rounded-xl border transition-all cursor-pointer",
              form.watch("inVatSystem") ? "bg-blue-50 border-blue-100 ring-2 ring-blue-500/10" : "bg-slate-50 border-slate-100 hover:bg-slate-100"
            )}
            onClick={() => form.setValue("inVatSystem", !form.getValues("inVatSystem"))}>
              <Checkbox
                id="inVatSystem"
                checked={form.watch("inVatSystem")}
                onCheckedChange={(c) =>
                  form.setValue("inVatSystem", c as boolean)
                }
                className="w-5 h-5 rounded-md border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
              />
              <div className="flex flex-col">
                <Label htmlFor="inVatSystem" className="font-bold text-slate-900 cursor-pointer text-sm">
                  Subjekt je u sustavu PDV-a
                </Label>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Označite ako vaša tvrtka ili obrt obračunava PDV.
                </p>
              </div>
            </div>
            
            {form.watch("inVatSystem") && (
              <div className="space-y-2 max-w-[240px] pl-2 border-l-2 border-blue-200 animate-in slide-in-from-left-2">
                <Label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Zadana stopa PDV-a (%)</Label>
                <div className="relative">
                  <Input
                    type="number"
                    {...form.register("defaultVatRate", { valueAsNumber: true })}
                    className="h-11 rounded-xl border-slate-200 font-black text-center focus:ring-4 focus:ring-blue-500/10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400 -mt-0.5">%</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-end gap-4 pt-10">
          <Button 
            type="submit" 
            className="w-full sm:w-auto h-14 px-12 font-extrabold text-lg rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-600/15 active:scale-[0.97] transition-all text-white"
          >
            <Save className="mr-3 h-5 w-5" /> Spremi sve postavke
          </Button>
        </div>
      </form>
    </div>
  );
}
