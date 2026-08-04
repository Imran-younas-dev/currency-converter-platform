import { HISTORY_STORAGE_KEY, MAX_HISTORY_ITEMS } from '@/constants';
import type { ConversionHistoryItem, ConversionResult } from '@/types';

function createHistoryId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadConversionHistory(): ConversionHistoryItem[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as ConversionHistoryItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveConversionHistory(items: ConversionHistoryItem[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
}

export function createHistoryItem(result: ConversionResult): ConversionHistoryItem {
  const now = new Date();

  return {
    id: createHistoryId(),
    amount: result.amount,
    fromCurrency: result.baseCurrency,
    toCurrency: result.targetCurrency,
    exchangeRate: result.exchangeRate,
    convertedAmount: result.convertedAmount,
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString(),
    rateDate: result.date,
  };
}

export function prependHistoryItem(
  items: ConversionHistoryItem[],
  item: ConversionHistoryItem,
): ConversionHistoryItem[] {
  return [item, ...items].slice(0, MAX_HISTORY_ITEMS);
}
