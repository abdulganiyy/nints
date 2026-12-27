
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

import { Type } from 'class-transformer';

import { FinancingType } from '../../../../generated/prisma';

export class CreateApplicationDto {
  @Type(() => Number)
  @IsNumber()
  @Min(1000)
  requestedAmount!: number;

  @IsEnum(FinancingType)
  financingType!: FinancingType;

  @IsOptional()
  @IsString()
  purpose?: string;

  @IsOptional()
  @IsString()
  @MinLength(5)
  description?: string;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  tenureDays!: number;
}