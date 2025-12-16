import { IsDateString, IsEnum, IsOptional, IsString, ValidateIf } from 'class-validator';
import { PartialType, ApiPropertyOptional } from '@nestjs/swagger';
import { StatutPret } from '../common/enums';

export class PretCreateDto {
  @IsString() livreId: string;
  @IsString() amiId: string;

  @IsOptional() @IsDateString() dateRetourPrevu?: string;

  @ApiPropertyOptional({ enum: StatutPret, description: 'Statut du prêt (EN_RETARD est automatique)' })
  @IsOptional() 
  @IsEnum(StatutPret)
  @ValidateIf((obj) => obj.statut !== StatutPret.EN_RETARD) // Empêche EN_RETARD manuel
  statut?: StatutPret;
}

export class PretRetourDto {
  @IsOptional() @IsDateString() dateRetour?: string;
}

export class PretUpdateDto extends PartialType(PretCreateDto) {}