import { Type } from 'class-transformer';
import { IsNumber, IsString, Length, Matches, Min } from 'class-validator';

export class ConvertCurrencyDto {
  @IsString()
  @Length(3, 3)
  @Matches(/^[A-Za-z]{3}$/)
  baseCurrency!: string;

  @IsString()
  @Length(3, 3)
  @Matches(/^[A-Za-z]{3}$/)
  targetCurrency!: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 6 })
  @Min(0.000001)
  amount!: number;
}
