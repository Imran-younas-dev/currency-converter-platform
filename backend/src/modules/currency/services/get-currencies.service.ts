import { Injectable } from '@nestjs/common';

import type { CurrencyInfo, FreeCurrencyCurrenciesResponse } from '../interfaces';
import { FreeCurrencyApiService } from './free-currency-api.service';

@Injectable()
export class GetCurrenciesService {
  constructor(private readonly freeCurrencyApiService: FreeCurrencyApiService) {}

  /**
   * Fetches and sorts all supported currencies from the Free Currency API.
   * @returns {Promise<CurrencyInfo[]>} - Supported currencies ordered by code.
   */
  async getCurrencies(): Promise<CurrencyInfo[]> {
    const payload =
      await this.freeCurrencyApiService.request<FreeCurrencyCurrenciesResponse>('/currencies');

    const data = Object.values(payload.data)
      .map((currency) => ({
        code: currency.code,
        name: currency.name,
        symbol: currency.symbol,
      }))
      .sort((a, b) => a.code.localeCompare(b.code));

    return data;
  }
}
