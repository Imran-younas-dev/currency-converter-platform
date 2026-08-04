import { IsDateString } from 'class-validator';

import { ConvertCurrencyDto } from './convert-currency.dto';

export class HistoricalConvertCurrencyDto extends ConvertCurrencyDto {
  @IsDateString()
  date!: string;
}
