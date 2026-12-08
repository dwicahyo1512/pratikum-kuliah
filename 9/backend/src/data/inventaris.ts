export interface BarangInventaris {
  id: number
  kode: string
  nama: string
  kategori: 'komputer' | 'proyektor' | 'switch' | 'router'
  jumlah: number
  kondisi: 'Baik' | 'Rusak Ringan' | 'Perlu Perbaikan'
  lokasi: string
}

export const inventarisLab: BarangInventaris[] = [
  {
    id: 1,
    kode: 'LAB-KOM-001',
    nama: 'PC Workstation Dell OptiPlex 7090',
    kategori: 'komputer',
    jumlah: 24,
    kondisi: 'Baik',
    lokasi: 'Lab Komputer 1',
  },
  {
    id: 2,
    kode: 'LAB-PRJ-001',
    nama: 'Proyektor Epson EB-X500',
    kategori: 'proyektor',
    jumlah: 2,
    kondisi: 'Baik',
    lokasi: 'Lab Komputer 1 & 2',
  },
  {
    id: 3,
    kode: 'LAB-SWT-001',
    nama: 'Switch Cisco Catalyst 2960-X 24-Port',
    kategori: 'switch',
    jumlah: 4,
    kondisi: 'Baik',
    lokasi: 'Rak Server Lab Jaringan',
  },
  {
    id: 4,
    kode: 'LAB-RTR-001',
    nama: 'Router MikroTik RB4011iGS+RM',
    kategori: 'router',
    jumlah: 3,
    kondisi: 'Baik',
    lokasi: 'Rak Server Lab Jaringan',
  },
]
