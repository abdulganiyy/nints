
import { IsString } from 'class-validator';

export class SelectLenderDto {
  @IsString()
  lenderId!: string;
}