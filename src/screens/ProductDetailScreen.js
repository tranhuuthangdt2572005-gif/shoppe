import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import AppButton from "../components/AppButton";
import { productApi } from "../services/api";
import { addToCart } from "../store/cartSlice";
import { selectIsFavorite, toggleFavorite } from "../store/favoritesSlice";
import { colors } from "../theme/colors";
import { formatCurrency, titleCase } from "../utils/format";

const sizes = ["S", "M", "L", "XL"];
const colorOptions = [
  { name: "Black", value: "#111111" },
  { name: "Blue", value: "#0056D2" },
  { name: "Red", value: "#FF4B4B" },
  { name: "Green", value: "#12A150" },
];

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const dispatch = useDispatch();
  const isFavorite = useSelector(selectIsFavorite(productId));
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(colorOptions[1]);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setIsLoading(true);
        const data = await productApi.getProduct(productId);
        setProduct(data);
      } catch (error) {
        Alert.alert("Error", "Could not load product detail.");
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;

    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        selectedSize,
        selectedColor: selectedColor.name,
      }),
    );
    Alert.alert("Added to cart", `${product.title} is now in your cart.`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigation.navigate("MainTabs", { screen: "Cart" });
  };

  const handleToggleFavorite = () => {
    if (!product) return;
    dispatch(toggleFavorite(product));
  };

  if (isLoading || !product) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <Pressable
            style={styles.iconButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <Pressable
            style={[styles.iconButton, isFavorite && styles.activeIconButton]}
            onPress={handleToggleFavorite}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={22}
              color={isFavorite ? colors.background : colors.text}
            />
          </Pressable>
        </View>
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
        <Text style={styles.category}>{titleCase(product.category)}</Text>
        <Text style={styles.title}>{product.title}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color="#F5A524" />
          <Text style={styles.ratingText}>
            {product.rating?.rate || 4.8} ({product.rating?.count || 0} reviews)
          </Text>
        </View>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        <Text style={styles.description}>{product.description}</Text>

        <Text style={styles.sectionTitle}>Color</Text>
        <View style={styles.colorRow}>
          {colorOptions.map((option) => {
            const active = selectedColor.name === option.name;
            return (
              <Pressable
                key={option.name}
                onPress={() => setSelectedColor(option)}
                style={[styles.colorOuter, active && styles.selectedColorOuter]}
              >
                <View
                  style={[styles.colorInner, { backgroundColor: option.value }]}
                />
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Size</Text>
        <View style={styles.sizeRow}>
          {sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <Pressable
                key={size}
                onPress={() => setSelectedSize(size)}
                style={[styles.size, active && styles.activeSize]}
              >
                <Text
                  style={[styles.sizeText, active && styles.activeSizeText]}
                >
                  {size}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <View style={styles.bottomBar}>
        <AppButton
          title="Add to Cart"
          variant="outline"
          onPress={handleAddToCart}
          style={styles.cta}
        />
        <AppButton title="Buy Now" onPress={handleBuyNow} style={styles.cta} />
      </View>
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
  scroll: {
    paddingBottom: 112,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  activeIconButton: {
    backgroundColor: colors.price,
  },
  imageWrap: {
    height: 340,
    marginHorizontal: 20,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginVertical: 16,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  activeDot: {
    width: 20,
    backgroundColor: colors.accent,
  },
  category: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    paddingHorizontal: 20,
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 31,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  ratingText: {
    color: colors.muted,
    fontSize: 14,
  },
  price: {
    color: colors.price,
    fontSize: 24,
    fontWeight: "900",
    paddingHorizontal: 20,
    marginTop: 14,
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    paddingHorizontal: 20,
    marginTop: 12,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
    paddingHorizontal: 20,
    marginTop: 24,
  },
  colorRow: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    marginTop: 12,
  },
  colorOuter: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedColorOuter: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  colorInner: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  sizeRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    marginTop: 12,
  },
  size: {
    width: 48,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  activeSize: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  sizeText: {
    color: colors.text,
    fontWeight: "800",
  },
  activeSizeText: {
    color: colors.background,
  },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    gap: 12,
    padding: 16,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cta: {
    flex: 1,
  },
});
