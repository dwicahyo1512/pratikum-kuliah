<script setup>
import { useCartStore } from '../stores/cart'
import { formatRupiah } from '../data/products'

const props = defineProps({
  product: { type: Object, required: true },
})

const cart = useCartStore()

function beli() {
  cart.add(props.product)
}
</script>

<template>
  <article class="product-card">
    <div class="product-emoji">{{ product.emoji }}</div>
    <span class="product-category">{{ product.category }}</span>
    <h3 class="product-name">{{ product.name }}</h3>
    <p class="product-description">{{ product.description }}</p>
    <p class="product-price">{{ formatRupiah(product.price) }}</p>
    <button class="btn-beli" @click="beli">🛒 Beli</button>
  </article>
</template>
