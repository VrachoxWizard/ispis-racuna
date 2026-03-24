import { z } from "zod";

export const businessProfileSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Naziv je obavezan"),
  owner: z.string().optional(),
  oib: z.string().min(1, "OIB je obavezan"),
  address: z.string().min(1, "Adresa je obavezna"),
  city: z.string().min(1, "Grad je obavezan"),
  zipCode: z.string().optional(),
  email: z.string().email("Neispravan email").optional().or(z.literal("")),
  phone: z.string().optional(),
  iban: z.string().min(1, "IBAN je obavezan"),
  inVatSystem: z.boolean(),
  defaultVatRate: z.coerce.number().min(0).max(100),
});

export type BusinessProfile = z.infer<typeof businessProfileSchema>;

export const clientSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Naziv je obavezan"),
  oib: z.string().optional(),
  address: z.string().min(1, "Adresa je obavezna"),
  city: z.string().min(1, "Grad je obavezan"),
  zipCode: z.string().optional(),
  email: z.string().email("Neispravan email").optional().or(z.literal("")),
});

export type Client = z.infer<typeof clientSchema>;

export const lineItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, "Opis je obavezan"),
  quantity: z.coerce
    .number({ message: "Količina je obavezna" })
    .min(0.01, "Količina mora biti veća od 0"),
  unit: z.string(),
  unitPrice: z.coerce
    .number({ message: "Cijena je obavezna" })
    .min(0, "Cijena ne može biti negativna"),
  vatRate: z.coerce.number().min(0).max(100),
});

export type LineItem = z.infer<typeof lineItemSchema>;

export const documentSchema = z.object({
  id: z.string(),
  type: z.enum(["ponuda", "racun"]),
  documentNumber: z.string().min(1, "Broj dokumenta je obavezan"),
  status: z.enum(["poslano", "placeno", "kasni", "skica"]),

  issuer: businessProfileSchema,
  client: clientSchema,

  issueDate: z.string(), // ISO string date
  dueDate: z.string(), // ISO string date

  items: z.array(lineItemSchema).min(1, "Dodajte barem jednu stavku"),

  subtotal: z.coerce.number(),
  vatTotal: z.coerce.number(),
  total: z.coerce.number(),

  note: z.string().optional(),
  model: z.string().optional(),
  referenceNumber: z.string().optional(), // poziv na broj

  createdAt: z.string(), // ISO
  updatedAt: z.string(), // ISO
});

export type AppDocument = z.infer<typeof documentSchema>;
