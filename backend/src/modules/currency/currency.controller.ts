import { Controller, Get, Query } from '@nestjs/common';

import { ConvertCurrencyDto, HistoricalConvertCurrencyDto } from './dto';
import { ConvertHistoricalService, ConvertService, GetCurrenciesService } from './services';

@Controller('currency')
export class CurrencyController {
  constructor(
    private readonly getCurrenciesService: GetCurrenciesService,
    private readonly convertService: ConvertService,
    private readonly convertHistoricalService: ConvertHistoricalService,
  ) {}

  @Get('currencies')
  getCurrencies() {
    return this.getCurrenciesService.getCurrencies();
  }

  @Get('convert')
  convert(@Query() query: ConvertCurrencyDto) {
    return this.convertService.convert(query.baseCurrency, query.targetCurrency, query.amount);
  }

  @Get('historical')
  convertHistorical(@Query() query: HistoricalConvertCurrencyDto) {
    return this.convertHistoricalService.convertHistorical(
      query.baseCurrency,
      query.targetCurrency,
      query.amount,
      query.date,
    );
  }
}
