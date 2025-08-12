import { z } from 'zod';

export const schema = z.object({
    name: z
        .string()
        .min(2,'Имя слишком короткое'),
    surname: z
        .string()   
        .min(2, 'Фамилия слишком короткое'),
    email: z    
        .email('Неверный формат почты'),
    password: z
        .string()
        .min(5, 'Пароль слишком короткий'),
    confirmPassword: z
        .string()
        .min(5, 'Повторите пароль'),
})
.refine((data) => data.password === data.confirmPassword,{
    path: ['confirmPassword'],
    message: 'Пароли не совпадают'
})