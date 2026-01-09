<script setup lang="ts">
import CartItemCard from '../components/CartItemCard.vue';
import { useCartStore } from '../stores/cart';

const cartStore = useCartStore();

</script>


<template>
  <div class="cart-container">
    <h2>Cart View </h2>
    <div v-if="cartStore.itemCount === 0" class="empty-cart">
      Your cart is empty
    </div>
    <div v-else>
      <CartItemCard v-for="item in cartStore.items" :key="item.product.id" :item="item" />
      <div class="cart-summary">
        <p class="summary-item">Total Items: {{ cartStore.itemCount }}</p>
        <p class="summary-item">Total Price: ${{ cartStore.totalPrice }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-container {
  max-width: 800px;
  margin: 0 auto;
}

h2 {
  margin-bottom: 20px;
}

.cart-summary {
  padding: 16px;
  background: #f8f9fa;
  border-radius: 4px;
}

.summary-item {
  margin: 8px 0;
  font-size: 16px;
}
</style>