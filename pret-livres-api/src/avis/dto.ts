import { IsNotEmpty, IsInt, Min, Max, IsString } from 'class-validator';

export class AvisCreateDto {
  @IsString() livreId: string;  
  @IsInt() @Min(1) @Max(5) note: number;
  @IsString() commentaire: string;  
  @IsString() nom_redacteur: string;
}

export class AvisUpdateDto extends AvisCreateDto {}