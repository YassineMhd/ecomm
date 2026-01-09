<script setup lang="ts">
// import ProductsView from './views/ProductsView.vue';
// import CartView from './views/CartView.vue';
import { useCartStore } from './stores/cart';

const cartStore = useCartStore();

</script>

<template>
  <div class="app">
    <header>
      <h1>E-Shop Gallery</h1>
      <nav>
        <ul>
          <RouterLink to="/products" class="nav-link">Products</RouterLink>
          <RouterLink to="/cart" class="nav-link">Cart <span v-if="cartStore.itemCount > 0" class="cart-badge">{{ cartStore.itemCount }}</span></RouterLink>
        </ul>
      </nav>
    </header>


    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  display: flex;
  background-color: #333;
  color: white;
  padding: 20px;
  justify-content: space-between;
  align-items: center;
}

header h1 {
  margin: 0;
}

nav ul {
  display: flex;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.2s;
  font-size: 16px;
}

.cart-badge {
  background-color: #dc3545;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 14px;
  margin-left: 4px;
}

.main-content {
  flex: 1;
  padding: 20px;
}

@media (max-width: 550px) {
  header {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }

  header h1 {
    font-size: 20px;
  }

  nav ul {
    justify-content: center;
  }

  .nav-link {
    font-size: 14px;
    padding: 6px 12px;
  }
}
</style>
