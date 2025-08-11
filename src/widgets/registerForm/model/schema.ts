import { z } from 'zod';

export const schema = z.object({
    name: z
        .string()
        .min(2,'Name is too short'),
    surname: z
        .string()   
        .min(2, 'Surname is too short'),
    email: z    
        .email('Invalid email'),
    password: z
        .string()
        .min(5, 'Password is too short'),
    confirmPassword: z
        .string()
        .min(5, 'Repeat password'),
})
.refine((data) => data.password === data.confirmPassword,{
    path: ['confirmPassword'],
    message: 'Passwords do not match'
})