import { AppDocument } from "@/lib/types";
import { formatCurrency, formatShortDate } from "@/lib/format";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

// Optionally register a font that supports Croatian characters (č,ć,ž,š,đ)
Font.register({
  family: "Roboto",
  src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf",
});
Font.register({
  family: "Roboto-Bold",
  src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf",
});

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Roboto",
    fontSize: 9,
    color: "#334155", // slate-700
    lineHeight: 1.5,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0", // slate-200
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontFamily: "Roboto-Bold",
    color: "#0f172a", // slate-900
    marginBottom: 4,
    letterSpacing: -1,
  },
  documentNumber: {
    fontSize: 12,
    color: "#3b82f6", // blue-600
    fontFamily: "Roboto-Bold",
  },
  section: {
    marginBottom: 25,
  },
  issuerSection: {
    textAlign: "right",
  },
  issuerName: {
    fontFamily: "Roboto-Bold",
    fontSize: 14,
    color: "#0f172a",
    marginBottom: 4,
  },
  clientBox: {
    backgroundColor: "#f8fafc", // slate-50
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#3b82f6",
    marginBottom: 30,
  },
  clientTitle: {
    fontFamily: "Roboto-Bold",
    fontSize: 8,
    color: "#64748b", // slate-500
    textTransform: "uppercase",
    marginBottom: 8,
    letterSpacing: 1,
  },
  clientName: {
    fontFamily: "Roboto-Bold",
    fontSize: 12,
    color: "#0f172a",
    marginBottom: 2,
  },
  gridHead: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9", // slate-100
    padding: 8,
    fontFamily: "Roboto-Bold",
    textTransform: "uppercase",
    fontSize: 7,
    color: "#475569", // slate-600
    letterSpacing: 0.5,
    borderRadius: 4,
  },
  gridRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  col1: { width: "45%" },
  col2: { width: "10%", textAlign: "center" },
  col3: { width: "15%", textAlign: "right" },
  col4: { width: "10%", textAlign: "center" },
  col5: { width: "20%", textAlign: "right", fontFamily: "Roboto-Bold" },
  totalSection: {
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  totalBox: {
    width: "40%",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
    fontSize: 9,
    color: "#64748b",
  },
  grandTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    padding: 10,
    backgroundColor: "#0f172a", // slate-900
    color: "#fff",
    borderRadius: 6,
  },
  noteBox: {
    marginTop: 40,
    padding: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    borderRadius: 6,
    borderStyle: "dashed",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    color: "#94a3b8", // slate-400
    fontSize: 7,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    paddingTop: 10,
  },
});

interface Props {
  doc: AppDocument;
}

export function InvoicePDF({ doc }: Props) {
  const isPonuda = doc.type === "ponuda";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={{ width: "60%" }}>
            <Text style={styles.title}>{isPonuda ? "PONUDA" : "RAČUN"}</Text>
            <Text style={styles.documentNumber}>#{doc.documentNumber}</Text>
            
            <View style={{ marginTop: 15 }}>
              <View style={{ flexDirection: "row", marginBottom: 2 }}>
                <Text style={{ color: "#94a3b8", width: 80 }}>Datum izdavanja:</Text>
                <Text style={{ fontFamily: "Roboto-Bold" }}>{formatShortDate(doc.issueDate)}</Text>
              </View>
              <View style={{ flexDirection: "row", marginBottom: 2 }}>
                <Text style={{ color: "#94a3b8", width: 80 }}>Datum dospijeća:</Text>
                <Text style={{ color: "#ef4444", fontFamily: "Roboto-Bold" }}>{formatShortDate(doc.dueDate)}</Text>
              </View>
              {doc.model && doc.referenceNumber && (
                <View style={{ flexDirection: "row" }}>
                  <Text style={{ color: "#94a3b8", width: 80 }}>Poziv na broj:</Text>
                  <Text style={{ backgroundColor: "#f1f5f9", padding: "1 4" }}>{doc.model} {doc.referenceNumber}</Text>
                </View>
              )}
            </View>
          </View>
          
          <View style={[styles.issuerSection, { width: "40%" }]}>
            <Text style={styles.issuerName}>{doc.issuer.name}</Text>
            <Text>{doc.issuer.address}</Text>
            <Text>{doc.issuer.city}</Text>
            <Text style={{ marginTop: 4 }}>OIB: {doc.issuer.oib}</Text>
            <Text style={{ fontFamily: "Roboto-Bold", color: "#3b82f6" }}>IBAN: {doc.issuer.iban}</Text>
            {doc.issuer.email && <Text>{doc.issuer.email}</Text>}
          </View>
        </View>

        <View style={styles.clientBox}>
          <Text style={styles.clientTitle}>Primatelj / Klijent</Text>
          <Text style={styles.clientName}>{doc.client.name}</Text>
          <Text>{doc.client.address}</Text>
          <Text>{doc.client.city}</Text>
          {doc.client.oib && (
            <Text style={{ marginTop: 4, color: "#475569" }}>OIB: {doc.client.oib}</Text>
          )}
        </View>

        <View>
          <View style={styles.gridHead}>
            <Text style={styles.col1}>Opis usluge / proizvoda</Text>
            <Text style={styles.col2}>Kol.</Text>
            <Text style={styles.col3}>Cijena</Text>
            {doc.issuer.inVatSystem && <Text style={styles.col4}>PDV %</Text>}
            <Text style={styles.col5}>Iznos</Text>
          </View>

          {doc.items.map((item, i) => {
            const rowSubtotal = item.quantity * item.unitPrice;
            const rowTotal = doc.issuer.inVatSystem
              ? rowSubtotal * (1 + item.vatRate / 100)
              : rowSubtotal;
            return (
              <View key={i} style={styles.gridRow}>
                <Text style={styles.col1}>{item.description}</Text>
                <Text style={styles.col2}>{item.quantity} {item.unit}</Text>
                <Text style={styles.col3}>{formatCurrency(item.unitPrice)}</Text>
                {doc.issuer.inVatSystem && (
                  <Text style={styles.col4}>{item.vatRate}%</Text>
                )}
                <Text style={styles.col5}>{formatCurrency(rowTotal)}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.totalSection}>
          <View style={styles.totalBox}>
            <View style={styles.totalRow}>
              <Text>Osnovica (neto):</Text>
              <Text style={{ color: "#334155" }}>{formatCurrency(doc.subtotal)}</Text>
            </View>
            {doc.issuer.inVatSystem && (
              <View style={styles.totalRow}>
                <Text>Iznos PDV-a:</Text>
                <Text style={{ color: "#334155" }}>{formatCurrency(doc.vatTotal)}</Text>
              </View>
            )}
            <View style={styles.grandTotal}>
              <Text style={{ fontFamily: "Roboto-Bold", fontSize: 10 }}>UKUPNO ZA UPLATU:</Text>
              <Text style={{ fontFamily: "Roboto-Bold", fontSize: 14 }}>{formatCurrency(doc.total)}</Text>
            </View>
          </View>
        </View>

        {doc.note && (
          <View style={styles.noteBox}>
            <Text style={[styles.clientTitle, { marginBottom: 4 }]}>Napomena</Text>
            <Text style={{ fontStyle: "italic", color: "#64748b" }}>&quot;{doc.note}&quot;</Text>
          </View>
        )}

        {!doc.issuer.inVatSystem && (
          <View style={{ marginTop: 20, paddingLeft: 10, borderLeftWidth: 2, borderLeftColor: "#3b82f6" }}>
            <Text style={{ fontStyle: "italic", fontSize: 8, color: "#3b82f6" }}>
              Plaćanja PDVa oslobođeno temeljem čl. 90. Zakona o PDV-u.
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <Text>Hvala na ukazanom povjerenju. | Dokument je kreiran pomoću aplikacije BrzaPonuda</Text>
        </View>
      </Page>
    </Document>
  );
}
