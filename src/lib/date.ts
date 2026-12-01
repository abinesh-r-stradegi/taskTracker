export const todayISO = (): string => new Date().toLocaleDateString("en-CA");

const format = (opts: Intl.DateTimeFormatOptions) => (iso: string): string =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", opts) : "—";

export const formatDate = format({ day: "2-digit", month: "short", year: "numeric" });
export const formatLongDate = format({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
