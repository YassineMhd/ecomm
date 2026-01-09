import type { Product } from '../types';

export async function fetchProducts(): Promise<Product[]> {
    const response = await fetch('https://fakestoreapi.com/products');
    if(!response.ok){
        throw new Error('Error fetching products')
    }
    const products: Product[] = await response.json();

    return products;
}