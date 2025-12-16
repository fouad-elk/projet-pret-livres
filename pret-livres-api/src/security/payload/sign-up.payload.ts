import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class SignUpPayload {
  @IsString()
  username: string;

  @IsString()
  @MinLength(6)     //  mot de passe min 6 caractères
  password: string;



  @IsEmail()
  email: string;   
  @IsOptional()
  @IsString()
  facebookHash?: string;

  @IsOptional()
  @IsString()
  googleHash?: string;
}
