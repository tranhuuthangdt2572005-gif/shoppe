import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsFavorite, toggleFavorite } from '../store/favoritesSlice';
import { colors } from '../theme/colors';
import { formatCurrency, titleCase } from '../utils/format';

export default function ProductCard({ product, onPress }) {
  const dispatch = useDispatch();
  const isFavorite = useSelector(selectIsFavorite(product.id));
  const originalPrice = product.price * 1.22;

  const handleToggleFavorite = (event) => {
    event.stopPropagation();
    dispatch(toggleFavorite(product));
  };

  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        <Pressable
          style={[styles.heart, isFavorite && styles.activeHeart]}
          onPress={handleToggleFavorite}
          hitSlop={8}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={18}
            color={isFavorite ? colors.background : colors.text}
          />
        </Pressable>
      </View>
      <View style={styles.meta}>
        <View style={styles.brandRow}>
          <Text style={styles.brand} numberOfLines={1}>
            {titleCase(product.category)}
          </Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={12} color="#F5A524" />
            <Text style={styles.ratingText}>{product.rating?.rate || '4.8'}</Text>
          </View>
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          <Text style={styles.original}>{formatCurrency(originalPrice)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    margin: 7,
  },
  pressed: {
    opacity: 0.88,
  },
  imageWrap: {
    height: 158,
    backgroundColor: colors.surfaceStrong,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeHeart: {
    backgroundColor: colors.price,
  },
  meta: {
    padding: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brand: {
    flex: 1,
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    color: colors.muted,
    fontSize: 12,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
    minHeight: 38,
    marginTop: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  price: {
    color: colors.price,
    fontSize: 16,
    fontWeight: '800',
  },
  original: {
    color: colors.muted,
    fontSize: 12,
    textDecorationLine: 'line-through',
  },
});
