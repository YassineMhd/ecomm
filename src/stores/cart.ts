import { defineStore } from "pinia";
import type { Product, CartItem } from "../types";

export const useCartStore = defineStore('cart', {
    state: () => {
        return {
            items: [] as CartItem[]
        }
    },

    getters: {
        itemCount: (state): number => {
            return state.items.reduce((acc: number, current: CartItem) => {
                acc = acc + current.quantity;
                return acc;
            }, 0)
        },

        totalPrice: (state): number => {
            return state.items.reduce((acc: number, current: CartItem) => {
                acc = acc + current.product.price * current.quantity;
                return acc;
            }, 0)
        }
    },

    actions: {
        removeItem(productId: number): void {
            this.items = this.items.filter((item: CartItem) => item.product.id !== productId)
        },

        addToCart(product: Product): void {
            const itemExist: CartItem | undefined = this.items.find((item: CartItem) => {
                return product.id === item.product.id
            })
            //console.log('IttemExist: ', itemExist)
            if (itemExist) {
                itemExist.quantity++;
            } else {
                this.items.push({ product, quantity: 1 })
            }
        }
    }
})