<script setup>
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
</script>

<template>
  <section class="page">
    <div class="page-head">
      <h2>Beranda &mdash; Katalog Produk</h2>
      <p>Halaman <code>/</code> &mdash; menampilkan katalog produk dengan komponen <code>ProductCard.vue</code>.</p>
    </div>

    <div class="product-grid">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </section>
</template>
