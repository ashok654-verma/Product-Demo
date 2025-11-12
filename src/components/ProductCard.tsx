import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Product } from '../types/product.types';
import { Colors } from '../constants/colors';
import { Strings } from '../constants/strings';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.thumbnail} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.brand}>{product.brand}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>
            {Strings.currency}{product.price}
          </Text>
          {product.discountPercentage > 0 && (
            <Text style={styles.discount}>
              {product.discountPercentage}% {Strings.off}
            </Text>
          )}
        </View>
        <View style={styles.ratingRow}>
          <Image source={require('../assets/images/star.png')} style={styles.star} />
          <Text style={styles.rating}>{product.rating}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBackground,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 12,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  thumbnail: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: Colors.thumbnailBackground,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  brand: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginRight: 8,
  },
  discount: {
    fontSize: 12,
    color: Colors.error,
    backgroundColor: Colors.errorBackground,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 16,
    color: Colors.textBlack,
    fontWeight: '400',
  },
  stock: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  star: {
    width: 24,
    height: 24,
    marginRight: 4,
    resizeMode: 'contain',
  },
});

