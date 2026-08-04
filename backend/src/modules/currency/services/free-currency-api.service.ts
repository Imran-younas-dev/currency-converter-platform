import {
  BadGatewayException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { AppConfig } from '../../../config/configuration';
import type { ConversionResult } from '../interfaces';

@Injectable()
export class FreeCurrencyApiService {
  private readonly logger = new Logger(FreeCurrencyApiService.name);
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.apiKey =
      this.configService.getOrThrow<AppConfig['freeCurrencyApi']['apiKey']>(
        'freeCurrencyApi.apiKey',
      );
    this.baseUrl = this.configService
      .getOrThrow<AppConfig['freeCurrencyApi']['baseUrl']>('freeCurrencyApi.baseUrl')
      .replace(/\/$/, '');
  }

  /**
   * Sends a GET request to the Free Currency API.
   * @param {string} path - API path relative to the configured base URL.
   * @param {Record<string, string>} [query={}] - Optional query parameters.
   * @returns {Promise<T>} - Parsed JSON response payload.
   */
  async request<T>(path: string, query: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`);

    Object.entries(query).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });

    let response: Response;

    try {
      response = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          apikey: this.apiKey,
        },
      });
    } catch (error) {
      this.logger.error(
        `Failed to reach Free Currency API (${path})`,
        error instanceof Error ? error.stack : undefined,
      );
      throw new ServiceUnavailableException(
        'Unable to reach the currency provider. Please try again.',
      );
    }

    if (!response.ok) {
      const providerMessage = await this.extractProviderMessage(response);
      this.logger.warn(`Free Currency API error on ${path}: ${response.status} ${providerMessage}`);

      throw new HttpException(
        providerMessage || 'Currency provider request failed.',
        this.mapProviderStatus(response.status),
      );
    }

    try {
      return (await response.json()) as T;
    } catch {
      throw new BadGatewayException('Currency provider returned an invalid response.');
    }
  }

  /**
   * Builds a normalized conversion result payload.
   * @param {number} amount - Source amount to convert.
   * @param {string} baseCurrency - Source currency code.
   * @param {string} targetCurrency - Target currency code.
   * @param {number} exchangeRate - Applied exchange rate.
   * @param {string | null} date - Historical date, or null for latest rates.
   * @returns {ConversionResult} - Normalized conversion response.
   */
  buildResult(
    amount: number,
    baseCurrency: string,
    targetCurrency: string,
    exchangeRate: number,
    date: string | null,
  ): ConversionResult {
    const convertedAmount = Number((amount * exchangeRate).toFixed(6));

    return {
      amount,
      baseCurrency,
      targetCurrency,
      exchangeRate,
      convertedAmount,
      date,
    };
  }

  private async extractProviderMessage(response: Response): Promise<string> {
    try {
      const body = (await response.json()) as { message?: string | string[] };

      if (Array.isArray(body.message)) {
        return body.message.join(', ');
      }

      if (typeof body.message === 'string' && body.message.trim()) {
        return body.message;
      }
    } catch {
      // Ignore JSON parse errors and fall back to status text.
    }

    return response.statusText || 'Currency provider request failed.';
  }

  private mapProviderStatus(status: number): number {
    if (status === 401 || status === 403) {
      return HttpStatus.BAD_GATEWAY;
    }

    if (status === 429) {
      return HttpStatus.TOO_MANY_REQUESTS;
    }

    if (status >= 400 && status < 500) {
      return HttpStatus.BAD_REQUEST;
    }

    return HttpStatus.BAD_GATEWAY;
  }
}
