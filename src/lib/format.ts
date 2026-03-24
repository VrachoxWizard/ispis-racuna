import { format } from "date-fns";
import { hr } from "date-fns/locale";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("hr-HR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return format(new Date(dateString), "dd. MMMM yyyy.", { locale: hr });
}

export function formatShortDate(dateString: string): string {
  return format(new Date(dateString), "dd.MM.yyyy.", { locale: hr });
}
