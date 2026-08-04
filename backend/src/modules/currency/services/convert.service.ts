import { BadGatewayException, Injectable } from '@nestjs/common';

import type { ConversionResult, FreeCurrencyLatestResponse } from '../interfaces';
import { FreeCurrencyApiService } from './free-currency-api.service';

@Injectable()
export class ConvertService {
  constructor(private readonly freeCurrencyApiService: FreeCurrencyApiService) {}

  /**
   * Converts an amount using the latest exchange rate.
   * @param {string} baseCurrency - Source currency code.
   * @param {string} targetCurrency - Target currency code.
   * @param {number} amount - Amount to convert.
   * @returns {Promise<ConversionResult>} - Conversion result with latest rate.
   */
  async convert(
    baseCurrency: string,
    targetCurrency: string,
    amount: number,
  ): Promise<ConversionResult> {
    const normalizedBase = baseCurrency.toUpperCase();
    const normalizedTarget = targetCurrency.toUpperCase();

    if (normalizedBase === normalizedTarget) {
      return this.freeCurrencyApiService.buildResult(
        amount,
        normalizedBase,
        normalizedTarget,
        1,
        null,
      );
    }

    const payload = await this.freeCurrencyApiService.request<FreeCurrencyLatestResponse>(
      '/latest',
      {
        base_currency: normalizedBase,
        currencies: normalizedTarget,
      },
    );

    const exchangeRate = payload.data[normalizedTarget];

    if (typeof exchangeRate !== 'number') {
      throw new BadGatewayException(
        `Exchange rate unavailable for ${normalizedBase} to ${normalizedTarget}.`,
      );
    }

    const data = this.freeCurrencyApiService.buildResult(
      amount,
      normalizedBase,
      normalizedTarget,
      exchangeRate,
      null,
    );

    return data;
  }
}
