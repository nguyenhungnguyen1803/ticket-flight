import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("vi-VN", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function formatTime(time: string): string {
  return time;
}

export function calcDuration(dep: string, arr: string): string {
  const [dH, dM] = dep.split(":").map(Number);
  const [aH, aM] = arr.split(":").map(Number);
  let mins = aH * 60 + aM - (dH * 60 + dM);
  if (mins < 0) mins += 24 * 60;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}g${m > 0 ? ` ${m}p` : ""}`;
}
