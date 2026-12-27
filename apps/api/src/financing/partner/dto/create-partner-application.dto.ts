
import {
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreatePartnerApplicationDto {
  @Type(() => Number)
  @IsNumber()
  @Min(1000)
  requestedAmount!: number;

  @IsOptional()
  @IsString()
  purpose?: string;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  tenureDays!: number;
}