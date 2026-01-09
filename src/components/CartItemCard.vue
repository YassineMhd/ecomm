<script setup lang="ts">
import type { CartItem } from '../types';
import { useCartStore } from '../stores/cart';

defineProps<{item: CartItem}>()
const cartStore = useCartStore();

const decrementItem = (item: CartItem) => {
    if(item.quantity === 1){
        cartStore.removeItem(item.product.id)
    } else {
        item.quantity--;
    }
}
</script>

<template>
    <div class="cart-item">
        <img :src="item.product.image" :alt="item.product.title" class="item-image" />
        <p class="item-title">{{ item.product.title }}</p>
        <p class="item-price">${{ item.product.price * item.quantity }}</p>
        <div class="counter">
            <button @click="decrementItem(item)" class="counter-btn">−</button>
            <span class="quantity">{{ item.quantity }}</span>
            <button @click="item.quantity++" class="counter-btn">+</button>
        </div>
        <button @click="cartStore.removeItem(item.product.id)" class="remove-btn">Remove</button>
    </div>
</template>


<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 12px;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: contain;
}

.item-title {
  flex: 1;
  margin: 0;
  font-size: 14px;
}

.item-price {
  font-weight: bold;
  margin: 0;
}

.counter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.counter-btn {
  width: 30px;
  height: 3px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}

.quantity {
  min-width: 24px;
  text-align: center;
}

.remove-btn {
  padding: 8px 16px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-left: auto;
}

@media (max-width: 550px) {
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .item-image {
    width: 100%;
    height: 150px;
    align-self: center;
  }

  .item-title {
    font-size: 16px;
  }

  .item-price {
    font-size: 18px;
  }

  .counter {
    width: 100%;
    justify-content: center;
  }

  .remove-btn {
    width: 100%;
    margin-left: 0;
  }
}
</style>