import { z } from 'zod'

export const schema = z.object({
    email: z
        .email('Invalid email!'),
    password: z
        .string()
        .min(5, 'Password should be at least 5 characters!')
})