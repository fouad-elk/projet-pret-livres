import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { PartialType, ApiPropertyOptional } from '@nestjs/swagger';


export class AmiCreateDto {
  @IsString() nom: string;
  @IsEmail() email: string;

 
}
export class AmiUpdateDto extends PartialType(AmiCreateDto) {}
