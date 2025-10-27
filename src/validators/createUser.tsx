import { z } from 'zod';

export const CreateUserSchema = z
  .object({
    username: z.string().min(3, { message: 'Nome deve ter ao menos 3 caracteres' }),
    email: z.string().email({ message: 'E-mail inválido' }),
    password: z
      .string()
      .min(8, { message: 'Senha deve ter ao menos 8 caracteres' })
      .refine((val) => /[A-Z]/.test(val), {
        message: 'A senha deve conter ao menos 1 letra maiúscula',
      })
      .refine((val) => /[a-z]/.test(val), {
        message: 'A senha deve conter ao menos 1 letra minúscula',
      })
      .refine((val) => /[0-9]/.test(val), {
        message: 'A senha deve conter ao menos 1 número',
      })
      .refine((val) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(val), {
        message: 'A senha deve conter ao menos 1 caractere especial',
      }),
    confirmPassword: z.string(),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'As senhas não conferem',
        path: ['confirmPassword'],
      });
    }
  });

export type CreateUserForm = z.infer<typeof CreateUserSchema>;
