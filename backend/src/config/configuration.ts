export type AppConfig = {
  port: number;
  nodeEnv: string;
  corsOrigins: string[];
  freeCurrencyApi: {
    apiKey: string;
    baseUrl: string;
  };
};

export default (): AppConfig => ({
  port: parseInt(process.env.PORT ?? '5000', 10),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  freeCurrencyApi: {
    apiKey: process.env.FREE_CURRENCY_API_KEY ?? '',
    baseUrl: process.env.FREE_CURRENCY_API_URL ?? 'https://api.freecurrencyapi.com/v1',
  },
});
