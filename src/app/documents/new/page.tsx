"use client";

import { DocumentForm } from "@/components/documents/DocumentForm";
import { useStoreHydration } from "@/hooks/useStoreHydration";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function NewDocumentContent() {
  const isHydrated = useStoreHydration();
  const searchParams = useSearchParams();
  const type = (searchParams.get("type") as "ponuda" | "racun") || "ponuda";

  if (!isHydrated) return <div className="p-8 text-center">Učitavanje...</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Nova {type === "ponuda" ? "ponuda" : "račun"}
        </h1>
        <p className="text-muted-foreground">
          Unesite podatke i kreirajte dokument.
        </p>
      </div>

      <DocumentForm type={type} />
    </div>
  );
}

export default function NewDocumentPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Učitavanje...</div>}>
      <NewDocumentContent />
    </Suspense>
  );
}
