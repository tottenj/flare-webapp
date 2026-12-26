import { AppError } from '@/lib/errors/AppError';

export class PhoneError extends AppError {
  constructor(message: string) {
    super({
      code: 'PHONE_ERROR',
      clientMessage: message,
    });
  }
}
