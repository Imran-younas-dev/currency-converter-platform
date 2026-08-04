import { BadGatewayException, Injectable } from '@nestjs/common';

import type { ConversionResult, FreeCurrencyHistoricalResponse } from '../interfaces';
import { FreeCurrencyApiService } from './free-currency-api.service';

@Injectable()
export class ConvertHistoricalService {
  constructor(private readonly freeCurrencyApiService: FreeCurrencyApiService) {}

  /**
   * Converts an amount using a historical exchange rate for a selected date.
   * @param {string} baseCurrency - Source currency code.
   * @param {string} targetCurrency - Target currency code.
   * @param {number} amount - Amount to convert.
   * @param {string} date - Historical date in YYYY-MM-DD format.
   * @returns {Promise<ConversionResult>} - Conversion result with historical rate.
   */
  async convertHistorical(
    baseCurrency: string,
    targetCurrency: string,
    amount: number,
    date: string,
  ): Promise<ConversionResult> {
    const normalizedBase = baseCurrency.toUpperCase();
    const normalizedTarget = targetCurrency.toUpperCase();

    if (normalizedBase === normalizedTarget) {
      return this.freeCurrencyApiService.buildResult(
        amount,
        normalizedBase,
        normalizedTarget,
        1,
        date,
      );
    }

    const payload = await this.freeCurrencyApiService.request<FreeCurrencyHistoricalResponse>(
      '/historical',
      {
        date,
        base_currency: normalizedBase,
        currencies: normalizedTarget,
      },
    );

    const ratesForDate = payload.data[date];
    const exchangeRate = ratesForDate?.[normalizedTarget];

    if (typeof exchangeRate !== 'number') {
      throw new BadGatewayException(
        `Historical exchange rate unavailable for ${normalizedBase} to ${normalizedTarget} on ${date}.`,
      );
    }

    const data = this.freeCurrencyApiService.buildResult(
      amount,
      normalizedBase,
      normalizedTarget,
      exchangeRate,
      date,
    );

    return data;
  }
}
