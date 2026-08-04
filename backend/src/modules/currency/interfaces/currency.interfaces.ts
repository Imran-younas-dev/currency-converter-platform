export type CurrencyInfo = {
  code: string;
  name: string;
  symbol: string;
};

export type ConversionResult = {
  amount: number;
  baseCurrency: string;
  targetCurrency: string;
  exchangeRate: number;
  convertedAmount: number;
  date: string | null;
};

export type FreeCurrencyCurrenciesResponse = {
  data: Record<
    string,
    {
      code: string;
      name: string;
      symbol: string;
    }
  >;
};

export type FreeCurrencyLatestResponse = {
  data: Record<string, number>;
};

export type FreeCurrencyHistoricalResponse = {
  data: Record<string, Record<string, number>>;
};
