import { Controller, Post, Body, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const { token, csrfToken } = await this.authService.login(loginDto);
    res.cookie('session', token, { httpOnly: true, sameSite: 'lax' });
    res.cookie('csrf', csrfToken, { httpOnly: false, sameSite: 'lax' });
    return { ok: true };
  }

  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('session');
    res.clearCookie('csrf');
    return { ok: true };
  }
}
