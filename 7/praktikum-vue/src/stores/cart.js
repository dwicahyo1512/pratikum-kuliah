import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // state: daftar item di keranjang
  const items = ref([])

  // getter: total jumlah barang
  const count = computed(() =>
    items.value.reduce((total, item) => total + item.qty, 0),
  )

  // getter: total harga belanja
  const totalPrice = computed(() =>
    items.value.reduce((total, item) => total + item.qty * item.price, 0),
  )

  // action: tambah produk ke keranjang (reaktif terhadap halaman /cart)
  function add(product) {
    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.qty++
    } else {
      items.value.push({ ...product, qty: 1 })
    }
  }

  function increase(id) {
    const item = items.value.find((item) => item.id === id)
    if (item) item.qty++
  }

  function decrease(id) {
    const item = items.value.find((item) => item.id === id)
    if (!item) return
    item.qty--
    if (item.qty <= 0) remove(id)
  }

  function remove(id) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function clear() {
    items.value = []
  }

  return { items, count, totalPrice, add, increase, decrease, remove, clear }
})
