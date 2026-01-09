<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { fetchProducts } from '../services/api';
import ProductCard from './ProductCard.vue';
import type { Product } from '../types';

const products = ref<Product[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
    try {
        products.value = await fetchProducts();
        console.log({ products });
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Failed to fetch products'
    } finally {
        loading.value = false;
    }


})
</script>


<template>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else class="products-grid">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
</template>

<style scoped>

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 12px;
}
</style>