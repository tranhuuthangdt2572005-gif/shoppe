import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotal,
} from '../store/cartSlice';
import { colors } from '../theme/colors';
import { formatCurrency } from '../utils/format';

export default function CartScreen({ navigation }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScreenHeader title="Cart" subtitle={`${items.length} selected item groups`} />
      <FlatList
        data={items}
        keyExtractor={(item) => item.cartKey}
        contentContainerStyle={[styles.list, items.length === 0 && styles.emptyList]}
        ListEmptyComponent={
          <EmptyState
            icon="bag-outline"
            title="Your cart is empty"
            message="Add a product from Home or Explore to start checkout."
          />
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <View style={styles.itemBody}>
              <View style={styles.itemTop}>
                <Text style={styles.itemTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Pressable onPress={() => dispatch(removeFromCart(item.cartKey))}>
                  <Ionicons name="trash-outline" size={20} color={colors.price} />
                </Pressable>
              </View>
              <Text style={styles.variant}>
                {item.selectedColor} / Size {item.selectedSize}
              </Text>
              <View style={styles.itemBottom}>
                <Text style={styles.price}>{formatCurrency(item.price)}</Text>
                <View style={styles.quantity}>
                  <Pressable
                    style={styles.quantityButton}
                    onPress={() => dispatch(decreaseQuantity(item.cartKey))}
                  >
                    <Ionicons name="remove" size={16} color={colors.text} />
                  </Pressable>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <Pressable
                    style={styles.quantityButton}
                    onPress={() => dispatch(increaseQuantity(item.cartKey))}
                  >
                    <Ionicons name="add" size={16} color={colors.text} />
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        )}
      />
      {items.length > 0 ? (
        <View style={styles.summary}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.total}>{formatCurrency(total)}</Text>
          </View>
          <AppButton
            title="Checkout"
            onPress={() => navigation.navigate('Checkout')}
            style={styles.checkout}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 112,
    gap: 12,
  },
  emptyList: {
    flexGrow: 1,
  },
  item: {
    flexDirection: 'row',
    gap: 14,
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  image: {
    width: 84,
    height: 96,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  itemBody: {
    flex: 1,
  },
  itemTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  itemTitle: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },
  variant: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
  },
  itemBottom: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: colors.price,
    fontSize: 16,
    fontWeight: '900',
  },
  quantity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    minWidth: 18,
    textAlign: 'center',
    color: colors.text,
    fontWeight: '800',
  },
  summary: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  totalLabel: {
    color: colors.muted,
    fontSize: 13,
  },
  total: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  checkout: {
    minWidth: 150,
  },
});
