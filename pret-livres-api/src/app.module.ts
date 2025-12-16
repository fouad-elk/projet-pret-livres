import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';

import { LivreModule } from './livre/livre.module';
import { AmiModule } from './ami/ami.module';
import { PretModule } from './pret/pret.module';
import { AvisModule } from './avis/avis.module';
import { UserModule } from './user/user.module';
import { SecurityModule } from './security/security.module';
import { JwtGuard } from './security/jwt-auth.guard';
import { RolesGuard } from './security/guards/roles.guard';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'ProjetWebLivre',
      password: 'motdepasse123',
      database: 'pret_livres',
      autoLoadEntities: true,
      synchronize: true,
      logging: ['error', 'warn', 'schema', 'query'],
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_TOKEN_SECRET || 'dev-secret-key',
      signOptions: { expiresIn: process.env.JWT_TOKEN_EXPIRE_IN || '3600s' },
    }),
    LivreModule,
    AmiModule,
    PretModule,
    AvisModule,
    UserModule,
    SecurityModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}