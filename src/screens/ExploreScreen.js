import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import ProductCard from "../components/ProductCard";
import ScreenHeader from "../components/ScreenHeader";
import EmptyState from "../components/EmptyState";
import { productApi } from "../services/api";
import { colors } from "../theme/colors";
import { titleCase } from "../utils/format";

const ALL = "all";

const CATEGORY_CONFIG = {
  all: {
    icon: "apps-outline",
    color: "#6366F1",
  },
  electronics: {
    icon: "hardware-chip-outline",
    color: "#3B82F6",
  },
  jewelery: {
    icon: "diamond-outline",
    color: "#F59E0B",
  },
  "men's clothing": {
    icon: "shirt-outline",
    color: "#10B981",
  },
  "women's clothing": {
    icon: "woman-outline",
    color: "#EC4899",
  },
};

export default function ExploreScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Sort
  const [sortBy, setSortBy] = useState("none");

  useEffect(() => {
    const boot = async () => {
      try {
        setIsLoading(true);

        const [productData, categoryData] = await Promise.all([
          productApi.getProducts(),
          productApi.getCategories(),
        ]);

        setProducts(productData);
        setCategories(categoryData);
      } catch (error) {
        Alert.alert("Error", "Could not load explore data.");
      } finally {
        setIsLoading(false);
      }
    };

    boot();
  }, []);

  useEffect(() => {
    const loadCategory = async () => {
      if (selectedCategory === ALL) return;

      try {
        setIsLoading(true);

        const data = await productApi.getProductsByCategory(selectedCategory);

        setProducts(data);
      } catch (error) {
        Alert.alert("Error", "Could not filter by category.");
      } finally {
        setIsLoading(false);
      }
    };

    loadCategory();
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    let data = [...products];

    if (normalized) {
      data = data.filter((product) =>
        `${product.title} ${product.category}`
          .toLowerCase()
          .includes(normalized),
      );
    }

    switch (sortBy) {
      case "rating":
        data.sort((a, b) => b.rating.rate - a.rating.rate);
        break;

      case "name":
        data.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "price-low":
        data.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        data.sort((a, b) => b.price - a.price);
        break;
    }

    return data;
  }, [products, query, sortBy]);

  const selectCategory = async (category) => {
    setSelectedCategory(category);

    if (category === ALL) {
      try {
        setIsLoading(true);

        const data = await productApi.getProducts();

        setProducts(data);
      } catch (error) {
        Alert.alert("Error", "Could not load products.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader title="Explore" subtitle="Search by product or category" />

      <View style={styles.search}>
        <Ionicons name="search" size={20} color={colors.muted} />

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search products..."
          placeholderTextColor={colors.muted}
          style={styles.input}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {[ALL, ...categories].map((category) => {
          const active = selectedCategory === category;

          const config = CATEGORY_CONFIG[category] || {
            icon: "cube-outline",
            color: colors.accent,
          };

          return (
            <Pressable
              key={category}
              onPress={() => selectCategory(category)}
              style={styles.categoryItem}
            >
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: active
                      ? config.color
                      : config.color + "22",
                  },
                ]}
              >
                <Ionicons
                  name={config.icon}
                  size={28}
                  color={active ? "#fff" : config.color}
                />
              </View>

              <Text
                style={[
                  styles.categoryText,
                  active && {
                    color: config.color,
                    fontWeight: "700",
                  },
                ]}
              >
                {category === ALL ? "All" : titleCase(category)}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* SORT FILTER */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        <Pressable
          style={[
            styles.filterButton,
            sortBy === "rating" && styles.activeFilter,
          ]}
          onPress={() => setSortBy("rating")}
        >
          <Ionicons
            name="star"
            size={16}
            color={sortBy === "rating" ? "#fff" : "#f59e0b"}
          />
          <Text
            style={[
              styles.filterText,
              sortBy === "rating" && styles.activeFilterText,
            ]}
          >
            Rating
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.filterButton,
            sortBy === "name" && styles.activeFilter,
          ]}
          onPress={() => setSortBy("name")}
        >
          <Ionicons
            name="text"
            size={16}
            color={sortBy === "name" ? "#fff" : colors.accent}
          />
          <Text
            style={[
              styles.filterText,
              sortBy === "name" && styles.activeFilterText,
            ]}
          >
            Name
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.filterButton,
            sortBy === "price-low" && styles.activeFilter,
          ]}
          onPress={() => setSortBy("price-low")}
        >
          <Ionicons
            name="arrow-down"
            size={16}
            color={sortBy === "price-low" ? "#fff" : "#16a34a"}
          />
          <Text
            style={[
              styles.filterText,
              sortBy === "price-low" && styles.activeFilterText,
            ]}
          >
            Lowest $
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.filterButton,
            sortBy === "price-high" && styles.activeFilter,
          ]}
          onPress={() => setSortBy("price-high")}
        >
          <Ionicons
            name="arrow-up"
            size={16}
            color={sortBy === "price-high" ? "#fff" : "#dc2626"}
          />
          <Text
            style={[
              styles.filterText,
              sortBy === "price-high" && styles.activeFilterText,
            ]}
          >
            Highest $
          </Text>
        </Pressable>

        <Pressable
          style={styles.filterButton}
          onPress={() => setSortBy("none")}
        >
          <Ionicons name="refresh" size={16} color={colors.accent} />
          <Text style={styles.filterText}>Reset</Text>
        </Pressable>
      </ScrollView>

      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="No matches"
              message="Try another keyword or category."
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
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  search: {
    minHeight: 50,
    marginHorizontal: 18,
    borderRadius: 14,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    marginLeft: 10,
  },

  categories: {
    paddingHorizontal: 18,
    paddingVertical: 16,
  },

  categoryItem: {
    alignItems: "center",
    marginRight: 18,
  },

  iconCircle: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  categoryText: {
    width: 75,
    textAlign: "center",
    fontSize: 13,
    color: colors.text,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  list: {
    paddingHorizontal: 13,
    paddingBottom: 25,
  },
  filterRow: {
    paddingHorizontal: 18,
    paddingBottom: 12,
    gap: 10,
  },

  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },

  activeFilter: {
    backgroundColor: colors.accent,
  },

  filterText: {
    marginLeft: 6,
    color: colors.text,
    fontWeight: "600",
  },

  activeFilterText: {
    color: "#df6565",
  },
});
