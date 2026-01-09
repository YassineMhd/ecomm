import { describe, it, expect, beforeEach, vi } from 'vitest'
import { fetchProducts } from '../api'
import type { Product } from '../../types'

describe('fetchProducts', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('should fetch products successfully', async () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        title: 'Test Product',
        price: 99.99,
        description: 'Test description',
        category: 'electronics',
        image: 'https://example.com/image.jpg',
        rating: {
          rate: 4.5,
          count: 100
        }
      }
    ]

    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockProducts),
      } as Response)
    )

    const products = await fetchProducts()

    expect(products).toEqual(mockProducts)
    expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products')
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('should throw error when fetch fails', async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: false,
      } as Response)
    )

    await expect(fetchProducts()).rejects.toThrow('Error fetching products')
    expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products')
  })

  it('should return empty array when no products', async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      } as Response)
    )

    const products = await fetchProducts()

    expect(products).toEqual([])
    expect(products).toHaveLength(0)
  })
})
