import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { Authentification } from './authentification.entity';
import { Token } from './token.entity';
import { SecurityService } from './security.service';
import { TokenService } from './token.service';
import { SecurityController } from './security.controller';
import { AuthentificationController } from './authentification.controller';
import { AuthentificationService } from './authentification.service';
import { JwtStrategie } from './jwt.strategie';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Authentification, Token]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_TOKEN_SECRET || 'dev-secret-key',
      signOptions: { expiresIn: process.env.JWT_TOKEN_EXPIRE_IN || '3600s' },
    }),
    UserModule,
  ],
  controllers: [SecurityController, AuthentificationController],
  providers: [
    SecurityService, 
    TokenService, 
    AuthentificationService, 
    JwtStrategie,
  ],
  exports: [],
})
export class SecurityModule {}
