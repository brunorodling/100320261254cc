import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(timestamp: number, language: string = 'pt'): string {
  const locales: Record<string, string> = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };
  const locale = locales[language] || 'pt-BR';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(timestamp));
}

export const MOOD_EMOJIS: Record<string, string> = {
  happy: '😀',
  calm: '😌',
  anxious: '😟',
  sad: '😞',
  angry: '😡',
};

export const MOOD_COLORS: Record<string, string> = {
  happy: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  calm: 'bg-green-100 text-green-700 border-green-200',
  anxious: 'bg-orange-100 text-orange-700 border-orange-200',
  sad: 'bg-blue-100 text-blue-700 border-blue-200',
  angry: 'bg-red-100 text-red-700 border-red-200',
};

export const MOOD_LABELS: Record<string, string> = {
  happy: 'Feliz',
  calm: 'Calmo',
  anxious: 'Ansioso',
  sad: 'Triste',
  angry: 'Irritado',
};
