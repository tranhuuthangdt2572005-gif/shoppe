import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import { removeFavorite, selectFavoriteItems } from '../store/favoritesSlice';
import { colors } from '../theme/colors';
import { formatCurrency, titleCase } from '../utils/format';

export default function NotificationScreen({ navigation }) {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavoriteItems);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Favorites"
        subtitle={`${favorites.length} favorite products`}
        right={
          <View style={styles.badge}>
            <Ionicons name="heart" size={15} color={colors.background} />
            <Text style={styles.badgeText}>{favorites.length}</Text>
          </View>
        }
      />
      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[styles.list, favorites.length === 0 && styles.emptyList]}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="No favorite products"
            message="Tap the heart on any product card to save it here."
          />
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.favoriteRow, pressed && styles.pressed]}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
          >
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <View style={styles.body}>
              <Text style={styles.category} numberOfLines={1}>
                {titleCase(item.category)}
              </Text>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.metaRow}>
                <Text style={styles.price}>{formatCurrency(item.price)}</Text>
                <View style={styles.rating}>
                  <Ionicons name="star" size={13} color="#F5A524" />
                  <Text style={styles.ratingText}>{item.rating?.rate || '4.8'}</Text>
                </View>
              </View>
            </View>
            <Pressable
              style={styles.removeButton}
              onPress={() => dispatch(removeFavorite(item.id))}
              hitSlop={8}
            >
              <Ionicons name="heart-dislike-outline" size={20} color={colors.price} />
            </Pressable>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  badge: {
    minWidth: 46,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.price,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 10,
  },
  badgeText: {
    color: colors.background,
    fontSize: 13,
    fontWeight: '900',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 12,
  },
  emptyList: {
    flexGrow: 1,
  },
  favoriteRow: {
    minHeight: 116,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.88,
  },
  image: {
    width: 78,
    height: 88,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  category: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 4,
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  price: {
    color: colors.price,
    fontSize: 16,
    fontWeight: '900',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    color: colors.muted,
    fontSize: 12,
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
