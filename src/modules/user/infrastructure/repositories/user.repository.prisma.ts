import { PrismaClient } from '@prisma/client';
import { IUserRepository, CreateUserData } from '../../domain/repositories/user.repository.interface';
import { UserEntity } from '../../domain/entities/user.entity';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  private toDomain(prismaUser: any): UserEntity {
    return new UserEntity({
      id: prismaUser.id,
      email: prismaUser.email,
      passwordHash: prismaUser.password,
      name: prismaUser.name ?? undefined,
      createdAt: prismaUser.createdAt,
    });
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) return null;
    return this.toDomain(user);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return null;
    return this.toDomain(user);
  }

  async create(data: CreateUserData): Promise<UserEntity> {
    const savedUser = await this.prisma.user.create({
      data: {
        email: data.email,
        password: data.passwordHash,
        name: data.name ?? null,
      },
    });

    return this.toDomain(savedUser);
  }
}
