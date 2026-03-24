import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AppDocument, BusinessProfile, Client } from "@/lib/types";

interface StoreState {
  documents: AppDocument[];
  businessProfile: BusinessProfile | null;
  savedClients: Client[];

  // Actions
  addDocument: (doc: AppDocument) => void;
  updateDocument: (id: string, doc: Partial<AppDocument>) => void;
  deleteDocument: (id: string) => void;
  duplicateDocument: (id: string) => void;
  convertPonudaToRacun: (id: string) => void;

  updateBusinessProfile: (profile: BusinessProfile) => void;

  addClient: (client: Client) => void;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      documents: [],
      businessProfile: null,
      savedClients: [],

      addDocument: (doc) =>
        set((state) => ({ documents: [...state.documents, doc] })),

      updateDocument: (id, updatedFields) =>
        set((state) => ({
          documents: state.documents.map((doc) =>
            doc.id === id
              ? {
                  ...doc,
                  ...updatedFields,
                  updatedAt: new Date().toISOString(),
                }
              : doc,
          ),
        })),

      deleteDocument: (id) =>
        set((state) => ({
          documents: state.documents.filter((doc) => doc.id !== id),
        })),

      duplicateDocument: (id) => {
        const { documents } = get();
        const docToCopy = documents.find((doc) => doc.id === id);
        if (!docToCopy) return;

        const newDoc: AppDocument = {
          ...docToCopy,
          id: crypto.randomUUID(),
          documentNumber: `${docToCopy.documentNumber}-kopija`,
          status: "skica",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          issueDate: new Date().toISOString(),
          dueDate: new Date().toISOString(),
          // Deep copy arrays and objects
          issuer: { ...docToCopy.issuer },
          client: { ...docToCopy.client },
          items: docToCopy.items.map((item) => ({
            ...item,
            id: crypto.randomUUID(),
          })),
        };

        set((state) => ({ documents: [...state.documents, newDoc] }));
      },

      convertPonudaToRacun: (id) => {
        const { documents } = get();
        const docToCopy = documents.find((doc) => doc.id === id);
        if (!docToCopy || docToCopy.type !== "ponuda") return;

        const dateString = new Date().toISOString().split("T")[0];
        const year = dateString.split("-")[0];

        // Find highest existing racun number for the current year
        const existingRacuniThisYear = documents.filter(
          (d) => d.type === "racun" && d.createdAt.startsWith(year),
        );
        let maxNumber = 0;
        existingRacuniThisYear.forEach((d) => {
          const parts = d.documentNumber.split("-");
          if (parts.length >= 3) {
            const num = parseInt(parts[parts.length - 1], 10);
            if (!isNaN(num) && num > maxNumber) {
              maxNumber = num;
            }
          }
        });
        const nextNumber = maxNumber + 1;

        const newDoc: AppDocument = {
          ...docToCopy,
          id: crypto.randomUUID(),
          type: "racun",
          status: "skica",
          documentNumber: `R-${year}-${nextNumber.toString().padStart(3, "0")}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          issueDate: new Date().toISOString(),
          dueDate: new Date(
            Date.now() + 14 * 24 * 60 * 60 * 1000,
          ).toISOString(), // 14 days default
          // Deep copy arrays and objects
          issuer: { ...docToCopy.issuer },
          client: { ...docToCopy.client },
          items: docToCopy.items.map((item) => ({
            ...item,
            id: crypto.randomUUID(),
          })),
        };

        set((state) => ({ documents: [...state.documents, newDoc] }));
      },

      updateBusinessProfile: (profile) =>
        set(() => ({ businessProfile: profile })),

      addClient: (client) =>
        set((state) => {
          if (!client.id) client.id = crypto.randomUUID();
          return { savedClients: [...state.savedClients, client] };
        }),

      updateClient: (id, clientData) =>
        set((state) => ({
          savedClients: state.savedClients.map((client) =>
            client.id === id ? { ...client, ...clientData } : client,
          ),
        })),

      deleteClient: (id) =>
        set((state) => ({
          savedClients: state.savedClients.filter((client) => client.id !== id),
        })),
    }),
    {
      name: "brzaponuda-storage",
    },
  ),
);
