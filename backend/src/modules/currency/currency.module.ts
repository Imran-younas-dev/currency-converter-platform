import { Module } from '@nestjs/common';

import { CurrencyController } from './currency.controller';
import {
  ConvertHistoricalService,
  ConvertService,
  FreeCurrencyApiService,
  GetCurrenciesService,
} from './services';

@Module({
  controllers: [CurrencyController],
  providers: [
    FreeCurrencyApiService,
    GetCurrenciesService,
    ConvertService,
    ConvertHistoricalService,
  ],
  exports: [GetCurrenciesService, ConvertService, ConvertHistoricalService],
})
export class CurrencyModule {}
