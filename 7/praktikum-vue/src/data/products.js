export const products = [
  {
    id: 1,
    name: 'Keyboard Mekanik RGB',
    category: 'Peripheral',
    price: 350000,
    emoji: '⌨️',
    description: 'Switch linear merah, keycaps PBT double-shot, mode wired.',
  },
  {
    id: 2,
    name: 'Mouse Wireless Ergonomis',
    category: 'Peripheral',
    price: 185000,
    emoji: '🖱️',
    description: 'Sensor 16K DPI, baterai tahan 70 hari, 6 tombol programmable.',
  },
  {
    id: 3,
    name: 'Headset Gaming Stereo',
    category: 'Audio',
    price: 275000,
    emoji: '🎧',
    description: 'Driver 50mm, mikrofon noise-canceling, bantalan memory foam.',
  },
]

export const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
