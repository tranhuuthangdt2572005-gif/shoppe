import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductCard from "../components/ProductCard";
import ScreenHeader from "../components/ScreenHeader";
import EmptyState from "../components/EmptyState";
import { productApi } from "../services/api";
import { colors } from "../theme/colors";

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadProducts = useCallback(async (refresh = false) => {
    try {
      refresh ? setIsRefreshing(true) : setIsLoading(true);

      const data = await productApi.getProducts();
      setProducts(data);
    } catch (error) {
      Toast.toast("Error", "Could not load products. Please try again.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader title="Discover" subtitle="Fresh picks from FakeStore" />

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Image
            source={require("../../assets/banner.png")}
            style={styles.banner}
            resizeMode="cover"
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => loadProducts(true)}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title="No products"
            message="Pull to refresh and load the catalog again."
          />
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate("ProductDetail", {
                productId: item.id,
              })
            }
          />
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

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },

  list: {
    paddingHorizontal: 13,
    paddingBottom: 24,
  },

  row: {
    justifyContent: "space-between",
    alignItems: "stretch",
  },

  banner: {
    width: "100%",
    height: 180,
    borderRadius: 18,
    marginTop: 6,
    marginBottom: 20,
  },
});
