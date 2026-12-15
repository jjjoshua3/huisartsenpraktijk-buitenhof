export type OpeningStatus = "open" | "lunch" | "closed";

const WORKDAYS = new Set(["Mon", "Tue", "Wed", "Thu", "Fri"]);

export function openingStatus(
  date: Date,
  timeZone = "Europe/Amsterdam",
): OpeningStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  const minute = Number(parts.find((part) => part.type === "minute")?.value);
  if (!WORKDAYS.has(weekday) || Number.isNaN(hour) || Number.isNaN(minute)) {
    return "closed";
  }

  const minutes = hour * 60 + minute;
  if (minutes < 8 * 60 || minutes >= 17 * 60) return "closed";
  if (minutes >= 12 * 60 && minutes < 13 * 60) return "lunch";
  return "open";
}
