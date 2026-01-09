<script setup lang="ts">
import type { Product } from '../types';
import { useCartStore } from '../stores/cart';

const cartStore = useCartStore();

const props = defineProps<{
  product: Product
}>()

</script>


<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.title" class="product-image"/>
    <p class="product-title">{{ product.title }}</p>
    <p class="product-price">${{ product.price }}</p>
    <button @click="cartStore.addToCart(product)" class="add-to-cart-btn">Add to cart</button>
  </div>
</template>

<style scoped>
.product-card {
 border: 1px solid #ddd;
  border-radius: 4px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  height: 100%;
  align-items: center;
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: contain;
  margin-bottom: 12px;
}

.product-title {
  height: 60px;
  margin: 8px 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  line-clamp: 3;
}

.product-price {
  margin: 8px 0;
  font-weight: bold;
}

.add-to-cart-btn {
  width: 100px;
  padding: 10px;
  background-color: #333;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  margin-top: auto;
}
</style>