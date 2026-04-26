import { Router } from 'express';
import prisma from '../core/database/prisma.client';
import { PrismaUserRepository } from '../modules/user/infrastructure/repositories/user.repository.prisma';
import { CreateUserUseCase } from '../modules/user/application/use-cases/create-user.use-case';
import { UserController } from '../modules/user/interfaces/http/user.controller';
import { createUserRoutes } from '../modules/user/interfaces/http/user.routes';

export const createApiRouter = (): Router => {
  const router = Router();

  // 1. Repositories
  const userRepository = new PrismaUserRepository(prisma);

  // 2. Use Cases
  const createUserUseCase = new CreateUserUseCase(userRepository);

  // 3. Controllers
  const userController = new UserController(createUserUseCase);

  // 4. Routes
  const userRoutes = createUserRoutes(userController);

  // Mount routes
  router.use('/users', userRoutes);

  return router;
};
