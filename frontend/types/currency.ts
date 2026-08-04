export type Currency = {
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

export type ConversionHistoryItem = {
  id: string;
  amount: number;
  fromCurrency: string;
  toCurrency: string;
  exchangeRate: number;
  convertedAmount: number;
  date: string;
  time: string;
  rateDate: string | null;
};
