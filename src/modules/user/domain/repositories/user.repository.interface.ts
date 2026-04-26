import { UserEntity } from '../entities/user.entity';

export interface CreateUserData {
  email: string;
  name?: string;
  passwordHash: string;
}

export interface IUserRepository {
  findById(id: string): Promise<UserEntity | null>;
  findByEmail(email: string): Promise<UserEntity | null>;
  create(data: CreateUserData): Promise<UserEntity>;
}
