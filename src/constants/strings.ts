
export const Strings = {
  searchPlaceholder: 'Search products...',
  loadingProducts: 'Loading products...',
  retry: 'Retry',
  failedToLoadProducts: 'Failed to load products',
  noProductsFound: 'No products found matching your search',
  noProductsAvailable: 'No products available',
  off: 'off',
  inStock: 'In Stock',
  outOfStock: 'Out of Stock',
  stockCount: (count: number) => `In Stock (${count})`,
  currency: '$',
} as const;


