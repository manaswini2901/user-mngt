import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtCookieStrategy extends PassportStrategy(Strategy, 'jwt-cookie') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => req?.cookies?.session,
      ]),
      secretOrKey: 'dev_jwt_secret_change_me', // use env in prod
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub };
  }
}
