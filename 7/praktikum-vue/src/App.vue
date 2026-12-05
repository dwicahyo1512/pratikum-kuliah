<script setup>
import { RouterView, RouterLink } from 'vue-router'
import { useCartStore } from './stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="app-wrapper">
    <header class="app-header">
      <div class="header-inner">
        <div class="brand-wrapper">
          <svg class="vue-logo" viewBox="0 0 261.76 226.69">
            <path d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z" fill="#41b883" />
            <path d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z" fill="#34495e" />
          </svg>
          <div>
            <h1 class="brand-title">Praktikum 07 &mdash; Vue Router + Pinia</h1>
            <p class="brand-sub">Routing &amp; State Management pada Aplikasi Katalog Produk</p>
          </div>
        </div>

        <div class="user-identity">
          <span>👤 Muhamad Dwi Cahyo</span>
          <span>&bull;</span>
          <span>NIM: 202569040042</span>
          <span>&bull;</span>
          <span>TI 3C</span>
        </div>
      </div>

      <nav class="app-nav">
        <RouterLink to="/">🏠 Beranda Katalog</RouterLink>
        <RouterLink to="/cart">
          🛒 Keranjang
          <span v-if="cart.count > 0" class="cart-badge">{{ cart.count }}</span>
        </RouterLink>
      </nav>
    </header>

    <main class="app-main">
      <RouterView />
    </main>

    <footer class="app-footer">
      <p>&copy; 2026 Muhamad Dwi Cahyo &mdash; NIM: 202569040042 &bull; TI 3C</p>
      <p>Tugas Praktikum Mandiri Pemrograman Web (Vue.js + Vue Router + Pinia)</p>
    </footer>
  </div>
</template>
