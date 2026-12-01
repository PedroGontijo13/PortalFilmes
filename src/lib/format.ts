export const year = (date?: string) => (date && date.length >= 4 ? date.slice(0, 4) : "");

export function score(value: number) {
  return new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
}

export function count(value: number) {
  return new Intl.NumberFormat("pt-BR").format(value);
}

export function runtime(minutes: number | null) {
  if (!minutes) return "";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest}min`;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}min`;
}

export function longDate(date?: string) {
  if (!date) return "";
  const value = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(value.getTime())) return "";
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(value);
}
