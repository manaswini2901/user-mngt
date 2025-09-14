import { Controller, Get, Query, Param, Post, Body, UseGuards, Patch, Delete } from '@nestjs/common';
import { JwtGuard } from './auth/jwt.guard';
import { CsrfGuard } from './auth/csrf.guard';
import { UsersService } from './users.service';
import { CreateUserDto } from './users/dto/create-user.dto';
import { UpdateUserDto } from './users/dto/update-user.dto';

@UseGuards(JwtGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async getUsers(@Query('page') page?: string, @Query('q') q?: string) {
    return this.usersService.list(page ? Number(page) : 1, q);
  }

  @UseGuards(CsrfGuard)
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return this.usersService.remove(Number(id));
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return this.usersService.findOne(Number(id));
  }

  @UseGuards(CsrfGuard)
  @Post()
  async createUser(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }
  @UseGuards(CsrfGuard)
  @Patch(':id')
  async updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.usersService.update(Number(id), body);
  }
}
