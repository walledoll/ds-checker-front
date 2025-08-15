import { z } from 'zod'

export const schema = z.object({
    email: z
        .email('Неверный формат почты'),
    password: z
        .string()
        .min(8, 'Пароль слишком короткий')
})