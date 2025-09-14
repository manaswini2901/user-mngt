import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtCookieStrategy } from './jwt-cookie.strategy';
import { JwtGuard } from './jwt.guard';
import { CsrfGuard } from './csrf.guard';
import { User } from '../user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      secret: 'dev_jwt_secret_change_me', // use env in prod
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtCookieStrategy, JwtGuard, CsrfGuard],
  exports: [AuthService, JwtGuard],
})
export class AuthModule {}
