import {createRouter, createWebHistory} from 'vue-router';

import ProductsView from '../views/ProductsView.vue';
import CartView from '../views/CartView.vue';

const routes = [
    {path: '/', component: ProductsView},
    {path: '/products', component: ProductsView},
    {path: '/cart', component: CartView}
];


const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;


