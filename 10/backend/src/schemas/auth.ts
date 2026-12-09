import { z } from 'zod'

export const registerSchema = z.object({
  nama: z
    .string({ message: 'Nama wajib diisi dan berupa teks' })
    .trim()
    .min(3, 'Nama minimal 3 karakter'),
  email: z
    .string({ message: 'Email wajib diisi' })
    .trim()
    .email('Format email tidak valid'),
  password: z
    .string({ message: 'Password wajib diisi' })
    .min(8, 'Password minimal 8 karakter'),
  umur: z
    .number({ message: 'Umur harus berupa angka' })
    .int('Umur harus berupa bilangan bulat')
    .min(17, 'Umur minimal 17 tahun'),
})

export type RegisterInput = z.infer<typeof registerSchema>
