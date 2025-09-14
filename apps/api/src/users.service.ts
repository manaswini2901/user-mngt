import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './users/dto/create-user.dto';
import { UpdateUserDto } from './users/dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}
  async list(page = 1, q?: string) {
    const limit = 10;
    page = Number(page);
    if (!page || page < 1) page = 1;
    const where = q
      ? [
          { firstName: ILike(`%${q}%`) },
          { lastName: ILike(`%${q}%`) },
          { email: ILike(`%${q}%`) },
        ]
      : undefined;
    const [items, total] = await this.userRepo.findAndCount({
      where,
      order: { id: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
  async create(data: CreateUserDto) {
    // Check for unique email
    const existing = await this.userRepo.findOne({ where: { email: data.email } });
    if (existing) {
      throw new ConflictException('Email already exists');
    }
    // Create and save user (store password as plain text for now)
    const user = this.userRepo.create({
      ...data,
      passwordHash: data.password,
    });
    await this.userRepo.save(user);
    // Optionally omit passwordHash in response
    const { passwordHash, ...result } = user;
    return result;
  }
  async update(id: number, data: UpdateUserDto) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    if (data.email && data.email !== user.email) {
      const emailExists = await this.userRepo.findOne({ where: { email: data.email } });
      if (emailExists) {
        throw new ConflictException('Email already exists');
      }
    }
    if (data.password) {
      user.passwordHash = data.password;
    }
    Object.assign(user, data);
    await this.userRepo.save(user);
    const { passwordHash, ...result } = user;
    return result;
  }
  async remove(id: number) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await this.userRepo.remove(user);
    return { ok: true };
  }
}
