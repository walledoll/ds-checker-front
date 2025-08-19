import { z } from 'zod';

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(8, 'Пароль слишком короткий'),
    newPassword: z.string().min(8, 'Пароль слишком короткий'),
    confirmNewPassword: z.string().min(8, 'Повторите пароль'),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ['confirmNewPassword'],
    message: 'Пароли не совпадают',
  });
