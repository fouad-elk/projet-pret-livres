import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategie extends PassportStrategy(Strategy) {
  constructor() {
    
    const jwtSecret = process.env.JWT_TOKEN_SECRET || 'dev-secret-key';
    
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: any) {
    
    return { id: payload.sub, email: payload.email };
  }
}
