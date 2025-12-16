import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { PartialType, ApiPropertyOptional } from '@nestjs/swagger';
import { GenreLivre } from '../common/enums';

export class LivreCreateDto {
  @IsString() titre: string;
  @IsString() auteur: string;

  @ApiPropertyOptional({ enum: GenreLivre })
  @IsOptional() @IsEnum(GenreLivre) genre?: GenreLivre; 
}

export class LivreUpdateDto extends PartialType(LivreCreateDto) {
  @IsOptional() @IsBoolean() disponible?: boolean;
}
