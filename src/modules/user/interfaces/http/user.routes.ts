import { Router } from 'express';
import { UserController } from './user.controller';

export const createUserRoutes = (userController: UserController): Router => {
  const router = Router();

  router.post('/register', userController.register);

  return router;
};
