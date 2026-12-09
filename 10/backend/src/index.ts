import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { registerSchema } from './schemas/auth'

const app = new Hono()

app.get('/', (c) => {
  return c.json({
    pesan: 'API Validasi Pendaftaran Akun - Praktikum 10',
    endpoints: ['POST /api/auth/register'],
  })
})

app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, (result, c) => {
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        pesan: issue.message,
      }))

      return c.json(
        {
          sukses: false,
          pesan: 'Validasi gagal, periksa kembali data yang dikirim',
          errors,
        },
        400
      )
    }
  }),
  (c) => {
    const data = c.req.valid('json')

    return c.json(
      {
        sukses: true,
        pesan: 'Pendaftaran akun berhasil',
        data: {
          nama: data.nama,
          email: data.email,
          umur: data.umur,
        },
      },
      201
    )
  }
)

export default app
