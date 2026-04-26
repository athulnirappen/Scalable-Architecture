import { Request, Response, NextFunction } from 'express';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { ApiResponse } from '../../../../shared/response/ApiResponse';

export class UserController {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}

  public register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const dto = req.body; // In real app, validate DTO before use
      const user = await this.createUserUseCase.execute(dto);
      res.status(201).json(ApiResponse.success('User registered successfully', user));
    } catch (error) {
      next(error);
    }
  };
}
