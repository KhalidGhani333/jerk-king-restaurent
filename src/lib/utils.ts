import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function pad2(n: number) {
  return n.toString().padStart(2, "0");
}

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type DayName = (typeof DAY_ORDER)[number];

export interface DayHours {
  day: DayName;
  open: string; // "11:00"
  close: string; // "22:00"
  closed?: boolean;
}

/** Returns whether a location is currently open, based on the browser's local time. */
export function isOpenNow(hours: DayHours[], now: Date = new Date()): boolean {
  const dayIndex = (now.getDay() + 6) % 7; // Monday = 0
  const today = hours.find((h) => h.day === DAY_ORDER[dayIndex]);
  if (!today || today.closed) return false;

  const [openH, openM] = today.open.split(":").map(Number);
  const [closeH, closeM] = today.close.split(":").map(Number);
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  return minutesNow >= openMinutes && minutesNow < closeMinutes;
}

export function todaysHours(hours: DayHours[], now: Date = new Date()): string {
  const dayIndex = (now.getDay() + 6) % 7;
  const today = hours.find((h) => h.day === DAY_ORDER[dayIndex]);
  if (!today || today.closed) return "Closed today";
  return `${formatTime(today.open)} - ${formatTime(today.close)}`;
}

export function formatTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12}${period}` : `${hour12}:${pad2(m)}${period}`;
}

/** Haversine distance in kilometers between two lat/lng points. */
export function distanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(h));
}
