"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageError = exports.DuplicateError = exports.AuthError = exports.NotFoundError = exports.ValidationError = exports.AppError = void 0;
// src/utils/Errors.ts
class AppError extends Error {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
        this.date = new Date();
        if (typeof Error.captureStackTrace === "function") {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
exports.AppError = AppError;
class ValidationError extends AppError {
}
exports.ValidationError = ValidationError;
class NotFoundError extends AppError {
}
exports.NotFoundError = NotFoundError;
class AuthError extends AppError {
}
exports.AuthError = AuthError;
class DuplicateError extends AppError {
}
exports.DuplicateError = DuplicateError;
class StorageError extends AppError {
}
exports.StorageError = StorageError;
