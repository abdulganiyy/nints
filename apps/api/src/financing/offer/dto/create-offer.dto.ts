import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { FinancingType } from '../../../../generated/prisma';

export class CreateOfferDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(FinancingType)
  financingType!: FinancingType;

  @IsNumber()
  @Min(1000)
  amount!: number;

  @IsOptional()
  @IsNumber()
  minAmount?: number;

  @IsOptional()
  @IsNumber()
  maxAmount?: number;

  @IsNumber()
  @Min(1)
  tenureDays!: number;

  @IsNumber()
  @Min(0)
  profitAmount!: number;

  @IsEnum(['PUBLIC', 'PRIVATE'])
  visibility!: 'PUBLIC' | 'PRIVATE';
}