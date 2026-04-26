import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { CreateUserDTO, UserResponseDTO } from '../dto/user.dto';
import { AppError } from '../../../../shared/errors/AppError';
import bcrypt from 'bcryptjs';

export class CreateUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: CreateUserDTO): Promise<UserResponseDTO> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new AppError('Email already in use', 409);
    }

    // Use bcrypt for secure password hashing
    const passwordHash = await bcrypt.hash(dto.password, 10);
    
    const user = await this.userRepository.create({
      name: dto.name,
      email: dto.email,
      passwordHash
    });
    
    return {
      id: user.id as string,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt as Date
    };
  }
}
