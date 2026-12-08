import { Hono } from 'hono'
import { inventarisLab, type BarangInventaris } from './data/inventaris'

const app = new Hono()

app.get('/', (c) => {
  return c.json({
    pesan: 'API Inventaris Laboratorium - Praktikum 9',
    endpoints: [
      'GET /api/inventaris',
      'GET /api/inventaris/:id',
      'POST /api/inventaris',
    ],
  })
})

// 1. GET /api/inventaris - Daftar semua barang inventaris
app.get('/api/inventaris', (c) => {
  return c.json({
    sukses: true,
    total: inventarisLab.length,
    data: inventarisLab,
  })
})

// 2. GET /api/inventaris/:id - Detail satu barang berdasarkan ID
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))
  if (Number.isNaN(id)) {
    return c.json({ sukses: false, pesan: 'ID barang harus berupa angka' }, 400)
  }

  const barang = inventarisLab.find((item) => item.id === id)
  if (!barang) {
    return c.json({ sukses: false, pesan: `Barang dengan ID ${id} tidak ditemukan` }, 404)
  }

  return c.json({
    sukses: true,
    data: barang,
  })
})

// 3. POST /api/inventaris - Tambah barang inventaris baru
app.post('/api/inventaris', async (c) => {
  const body = await c.req.json<Partial<BarangInventaris>>().catch(() => null)
  if (!body || !body.nama || !body.kategori) {
    return c.json(
      {
        sukses: false,
        pesan: 'Field nama dan kategori wajib diisi',
      },
      400
    )
  }

  const nextId = inventarisLab.length > 0
    ? Math.max(...inventarisLab.map((item) => item.id)) + 1
    : 1

  const barangBaru: BarangInventaris = {
    id: nextId,
    kode: body.kode || `LAB-NEW-${String(nextId).padStart(3, '0')}`,
    nama: String(body.nama),
    kategori: body.kategori,
    jumlah: Number(body.jumlah ?? 1),
    kondisi: body.kondisi || 'Baik',
    lokasi: body.lokasi || 'Lab Komputer',
  }

  inventarisLab.push(barangBaru)

  return c.json(
    {
      sukses: true,
      pesan: 'Barang inventaris berhasil ditambahkan',
      data: barangBaru,
    },
    201
  )
})

export default app
