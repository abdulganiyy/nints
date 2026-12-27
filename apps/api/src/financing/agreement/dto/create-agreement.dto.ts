import { IsString, MinLength } from 'class-validator';

export class CreateAgreementDto {
  @IsString()
  @MinLength(1)
  agreementUrl!: string;

  @IsString()
  @MinLength(1)
  agreementVersion!: string;
}