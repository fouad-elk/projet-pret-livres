import { IsNotEmpty, IsEmail, MinLength, IsOptional } from 'class-validator';
import { PartialType } from '@nestjs/swagger';

// DTO pour la création d'utilisateur
export class UserCreateDto {
  @IsNotEmpty() name: string;
  @IsEmail() email: string;
  @MinLength(6) password: string;
}

// DTO pour la mise à jour d'utilisateur (tous les champs sont optionnels)
export class UserUpdateDto extends PartialType(UserCreateDto) {
  @IsOptional() @MinLength(6) password?: string;
}