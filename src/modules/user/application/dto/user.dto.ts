export interface CreateUserDTO {
  email: string;
  name?: string;
  password: string;
}

export interface UserResponseDTO {
  id: string;
  name?: string;
  email: string;
  createdAt: Date;
}
