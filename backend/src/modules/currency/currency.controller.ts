import { Controller } from '@nestjs/common';

import { CurrencyService } from './currency.service';

/**
 * Currency HTTP controller scaffolding.
 * Routes will be registered when currency endpoints are implemented.
 */
@Controller('currency')
export class CurrencyController {
  constructor(private readonly currencyService: CurrencyService) {}
}
