export class ApiResponse<T> {
  constructor(
    public success: boolean,
    public message: string,
    public data: T | null = null,
    public error: any = null
  ) {}

  static success<T>(message: string, data: T): ApiResponse<T> {
    return new ApiResponse(true, message, data);
  }

  static error(message: string, error?: any): ApiResponse<null> {
    return new ApiResponse(false, message, null, error);
  }
}
