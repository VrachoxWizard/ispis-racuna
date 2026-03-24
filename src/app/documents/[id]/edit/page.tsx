"use client";

import { use } from "react";
import { DocumentForm } from "@/components/documents/DocumentForm";
import { useStoreHydration } from "@/hooks/useStoreHydration";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";

export default function EditDocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const isHydrated = useStoreHydration();
  const router = useRouter();
  const { documents } = useStore();
  const { id } = use(params);

  if (!isHydrated) return <div className="p-8 text-center">Učitavanje...</div>;

  const doc = documents.find((d) => d.id === id);

  if (!doc) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold mb-4">Dokument nije pronađen</h2>
        <button
          className="text-primary hover:underline"
          onClick={() => router.push("/dashboard")}
        >
          Povratak na nadzornu ploču
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Uredi {doc.type === "ponuda" ? "ponudu" : "račun"}
        </h1>
        <p className="text-muted-foreground">{doc.documentNumber}</p>
      </div>

      <DocumentForm type={doc.type} initialData={doc} />
    </div>
  );
}
