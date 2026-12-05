<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { formatRupiah } from '../data/products'

const cart = useCartStore()
</script>

<template>
  <section class="page">
    <div class="page-head">
      <h2>Keranjang Belanja</h2>
      <p>Halaman <code>/cart</code> &mdash; item bertambah secara reaktif via <code>useCartStore()</code>.</p>
    </div>

    <p v-if="cart.items.length === 0" class="empty-cart">
      Keranjang masih kosong. Yuk, kembali ke <RouterLink to="/">katalog produk</RouterLink> untuk mulai belanja!
    </p>

    <div v-else class="cart-list">
      <div v-for="item in cart.items" :key="item.id" class="cart-item">
        <span class="cart-emoji">{{ item.emoji }}</span>
        <div class="cart-info">
          <h3>{{ item.name }}</h3>
          <p>{{ formatRupiah(item.price) }} &times; {{ item.qty }} = <strong>{{ formatRupiah(item.price * item.qty) }}</strong></p>
        </div>
        <div class="cart-actions">
          <button @click="cart.decrease(item.id)">−</button>
          <span class="cart-qty">{{ item.qty }}</span>
          <button @click="cart.increase(item.id)">+</button>
          <button class="cart-remove" @click="cart.remove(item.id)">Hapus</button>
        </div>
      </div>

      <div class="cart-total">
        <span>Total Belanja</span>
        <strong>{{ formatRupiah(cart.totalPrice) }}</strong>
      </div>

      <button class="btn-clear" @click="cart.clear()">Kosongkan Keranjang</button>
    </div>
  </section>
</template>
