import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../cart'
import type { Product } from '../../types'

describe('Cart Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  const mockProduct: Product = {
    id: 1,
    title: 'Test Product',
    price: 10.00,
    description: 'Test description',
    category: 'electronics',
    image: 'https://example.com/image.jpg',
    rating: { rate: 4.5, count: 100 }
  }

  const mockProduct2: Product = {
    id: 2,
    title: 'Test Product 2',
    price: 20.00,
    description: 'Test description 2',
    category: 'electronics',
    image: 'https://example.com/image2.jpg',
    rating: { rate: 4.0, count: 50 }
  }

  it('should initialize with empty cart', () => {
    const store = useCartStore()
    
    expect(store.items).toEqual([])
    expect(store.itemCount).toBe(0)
    expect(store.totalPrice).toBe(0)
  })

  it('should add product to cart', () => {
    const store = useCartStore()
    
    store.addToCart(mockProduct)
    
    expect(store.items).toHaveLength(1)
    expect(store.items[0]!.product.id).toBe(1)
    expect(store.items[0]!.quantity).toBe(1)
  })

  it('should increment quantity when adding same product', () => {
    const store = useCartStore()
    
    store.addToCart(mockProduct)
    store.addToCart(mockProduct)
    
    expect(store.items).toHaveLength(1)
    expect(store.items[0]!.quantity).toBe(2)
  })

  it('should add different products', () => {
    const store = useCartStore()
    
    store.addToCart(mockProduct)
    store.addToCart(mockProduct2)
    
    expect(store.items).toHaveLength(2)
    expect(store.items[0]!.product.id).toBe(1)
    expect(store.items[1]!.product.id).toBe(2)
  })

  it('should calculate itemCount correctly', () => {
    const store = useCartStore()
    
    store.addToCart(mockProduct)
    store.addToCart(mockProduct)
    store.addToCart(mockProduct2)
    
    expect(store.itemCount).toBe(3)
  })

  it('should calculate totalPrice correctly', () => {
    const store = useCartStore()
    
    store.addToCart(mockProduct)
    store.addToCart(mockProduct)
    store.addToCart(mockProduct2)
    
    expect(store.totalPrice).toBe(40.00)
  })

  it('should remove item from cart', () => {
    const store = useCartStore()
    
    store.addToCart(mockProduct)
    store.addToCart(mockProduct2)
    store.removeItem(1)
    
    expect(store.items).toHaveLength(1)
    expect(store.items[0]!.product.id).toBe(2)
  })

  it('should clear all items when removing all', () => {
    const store = useCartStore()
    
    store.addToCart(mockProduct)
    store.addToCart(mockProduct2)
    store.removeItem(1)
    store.removeItem(2)
    
    expect(store.items).toHaveLength(0)
    expect(store.itemCount).toBe(0)
    expect(store.totalPrice).toBe(0)
  })
})
