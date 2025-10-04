
export class AppError extends Error {
  public readonly date: Date;
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    this.date = new Date();
    if (typeof Error.captureStackTrace === "function") {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export class ValidationError extends AppError {}
export class NotFoundError extends AppError {}
export class AuthError extends AppError {}
export class DuplicateError extends AppError {}
export class StorageError extends AppError {}
