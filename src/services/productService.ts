import { ProductsResponse, ProductsQueryParams } from '../types/product.types';

const BASE_URL = 'https://dummyjson.com';

export const productService = {
  async getProducts(params: ProductsQueryParams): Promise<ProductsResponse> {
    const { limit, skip } = params;
    const response = await fetch(
      `${BASE_URL}/products?limit=${limit}&skip=${skip}`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }

    return response.json();
  },
};


