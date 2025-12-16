import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

export class SignInPayload {
  @ApiProperty()
  @IsNotEmpty()
  username: string;

  @ApiProperty()
  @IsNotEmpty()                                                         
  password: string;

  @ApiProperty({ required: false })
  @IsOptional()
  googleHash?: string;

  @ApiProperty({ required: false })
  @IsOptional() 
  facebookHash?: string;

  @ApiProperty({ required: false, default: false })
  socialLogin?: boolean;
}

