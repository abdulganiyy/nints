
import {
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { Type } from 'class-transformer';

export class PartnerDecisionDto {
  @Type(() => Number)
  @IsNumber()
  @Min(1000)
  approvedAmount!: number;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  tenureDays!: number;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  proposedProfit!: number;

  @IsOptional()
  @IsString()
  reason?: string;
}