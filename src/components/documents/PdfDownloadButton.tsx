"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { InvoicePDF } from "./InvoicePDF";
import { AppDocument } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { useEffect, useState } from "react";

export function PdfDownloadButton({ doc }: { doc: AppDocument }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <Button disabled variant="outline">
        <FileDown className="mr-2 h-4 w-4" /> Priprema...
      </Button>
    );
  }

  const fileName = `${doc.type === "ponuda" ? "Ponuda" : "Racun"}_${doc.documentNumber}.pdf`;

  return (
    <PDFDownloadLink document={<InvoicePDF doc={doc} />} fileName={fileName}>
      {({ loading }: { loading: boolean }) => (
        <Button
          disabled={loading}
          variant={doc.type === "ponuda" ? "outline" : "default"}
        >
          <FileDown className="mr-2 h-4 w-4" />
          {loading ? "Generiranje..." : "Preuzmi PDF"}
        </Button>
      )}
    </PDFDownloadLink>
  );
}
