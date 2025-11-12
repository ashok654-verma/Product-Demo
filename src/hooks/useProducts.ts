import { useInfiniteQuery } from '@tanstack/react-query';
import { productService } from '../services/productService';
import { Product } from '../types/product.types';

const LIMIT = 10;

export const useProducts = () => {
  return useInfiniteQuery({
    queryKey: ['products'],
    queryFn: ({ pageParam = 0 }) =>
      productService.getProducts({ limit: LIMIT, skip: pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalLoaded = allPages.reduce(
        (acc, page) => acc + page.products.length,
        0
      );
      return totalLoaded < lastPage.total ? totalLoaded : undefined;
    },
    initialPageParam: 0,
  });
};

export const useFilteredProducts = (searchQuery: string) => {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useProducts();

  const allProducts: Product[] =
    data?.pages.flatMap((page) => page.products) ?? [];

  const filteredProducts = allProducts.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    products: filteredProducts,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  };
};


