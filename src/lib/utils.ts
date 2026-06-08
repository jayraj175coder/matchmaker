import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function initials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}

export function formatHeight(cm: number) {
  const inches = Math.round(cm / 2.54);
  const feet = Math.floor(inches / 12);
  return `${feet}'${inches % 12}"`;
}

export function nowIso() {
  return new Date().toISOString();
}
