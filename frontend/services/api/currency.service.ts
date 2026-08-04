import { apiClient } from '@/services/api/client';
import type { ConversionResult, Currency } from '@/types';

type ConvertParams = {
  baseCurrency: string;
  targetCurrency: string;
  amount: number;
  date?: string;
};

function toQuery(params: Record<string, string | number>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    searchParams.set(key, String(value));
  });

  return searchParams.toString();
}

export const currencyService = {
  getCurrencies: () => apiClient<Currency[]>('/currency/currencies'),

  convert: ({ baseCurrency, targetCurrency, amount, date }: ConvertParams) => {
    if (date) {
      return apiClient<ConversionResult>(
        `/currency/historical?${toQuery({
          baseCurrency,
          targetCurrency,
          amount,
          date,
        })}`,
      );
    }

    return apiClient<ConversionResult>(
      `/currency/convert?${toQuery({
        baseCurrency,
        targetCurrency,
        amount,
      })}`,
    );
  },
};
