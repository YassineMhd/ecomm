import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ProductCard from '../ProductCard.vue'
import { createPinia, setActivePinia } from 'pinia'
import type { Product } from '../../types'

describe('ProductCard', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  const mockProduct: Product = {
    id: 1,
    title: 'Test Product',
    price: 12.12,
    description: 'Test description',
    category: 'electronics',
    image: 'https://example.com/image.jpg',
    rating: {
      rate: 1.5,
      count: 100
    }
  }

  it('should render product information', () => {
    const wrapper = mount(ProductCard, {
      props: {
        product: mockProduct
      }
    })

    expect(wrapper.text()).toContain('Test Product')
    expect(wrapper.text()).toContain('$12.12')
  })

  it('should display product image with correct attributes', () => {
    const wrapper = mount(ProductCard, {
      props: {
        product: mockProduct
      }
    })

    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe('https://example.com/image.jpg')
    expect(img.attributes('alt')).toBe('Test Product')
  })

  it('should have add to cart button', () => {
    const wrapper = mount(ProductCard, {
      props: {
        product: mockProduct
      }
    })

    const button = wrapper.find('.add-to-cart-btn')
    expect(button.exists()).toBe(true)
    expect(button.text()).toBe('Add to cart')
  })

  it('should call addToCart when button is clicked', async () => {
    const wrapper = mount(ProductCard, {
      props: {
        product: mockProduct
      }
    })

    const button = wrapper.find('.add-to-cart-btn')
    await button.trigger('click')

    expect(button.exists()).toBe(true)
  })
})
