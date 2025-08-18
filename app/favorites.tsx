import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useFavorites } from "./context/FavoritesContext";

export default function FavoritesScreen() {
  const { list, remove } = useFavorites();
  const [activeTab, setActiveTab] = useState(3); // 3 = Favorites index
  const chips = useMemo(() => ["Summer", "T-Shirts", "Shirts"], []);

  const renderStars = (rating: number) => {
    const filled = Math.round(rating);
    return (
      <View style={styles.starsRow}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Text
            key={i}
            style={[
              styles.star,
              i < filled ? styles.starFilled : styles.starEmpty,
            ]}
          >
            ★
          </Text>
        ))}
      </View>
    );
  };

  const renderItem = ({ item }: { item: (typeof list)[number] }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.thumb} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.brand}>{item.brand.toUpperCase()}</Text>
        <Text style={styles.name}>{item.name}</Text>
        {item.size ? (
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>Size: {item.size}</Text>
          </View>
        ) : null}
        <View style={styles.priceRow}>
          <Text style={styles.price}>{item.price}</Text>
          <View style={{ width: 12 }} />
          {renderStars(item.rating)}
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => remove(item.id)}
      >
        <Text style={styles.removeBtnText}>×</Text>
      </TouchableOpacity>
      {item.isNew && (
        <View style={styles.newBadgePill}>
          <Text style={styles.newText}>NEW</Text>
        </View>
      )}
      {/* Optional discount badge example
      <View style={styles.discountBadge}>
        <Text style={styles.discountText}>-30%</Text>
      </View> */}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <FlatList
        data={list}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View style={styles.headerRow}>
              <Text style={styles.title}>Favorites</Text>
              <View style={{ width: 24 }} />
            </View>
            {/* Chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsContainer}
            >
              {chips.map((c) => (
                <View style={styles.chip} key={c}>
                  <Text style={styles.chipText}>{c}</Text>
                </View>
              ))}
            </ScrollView>
            {/* Toolbar */}
            <View style={styles.toolbar}>
              <Text style={styles.toolbarText}>Filters</Text>
              <Text style={styles.toolbarText}>Price: lowest to high</Text>
            </View>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No favorites yet.</Text>
        }
        contentContainerStyle={[styles.listContent, { paddingBottom: 120 }]}
      />

      {/* Tab Bar */}
      <View style={styles.tabBar}>
        {tabIcons.map((tab, idx) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabItem}
            onPress={() => {
              setActiveTab(idx);
              if (tab.name === "Home") router.push("/Main");
              if (tab.name === "Favorites") router.push("/favorites");
            }}
          >
            <Image
              source={activeTab === idx ? tab.iconActive : tab.icon}
              style={styles.tabIcon}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === idx && styles.tabLabelActive,
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
    zIndex: 10,
  },
  tabItem: {
    alignItems: "center",
    flex: 1,
  },
  tabIcon: {
    width: 28,
    height: 24,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 12,
    color: "#888",
  },
  tabLabelActive: {
    color: "#FF3E3E",
    fontWeight: "bold",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#222" },
  chipsContainer: { paddingHorizontal: 16, paddingBottom: 8 },
  chip: {
    backgroundColor: "#F1F1F1",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
  },
  chipText: { color: "#222", fontWeight: "600" },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  toolbarText: { color: "#777" },
  listContent: { paddingHorizontal: 16, paddingBottom: 16 },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EEE",
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 12,
  },
  thumb: { width: 72, height: 72, borderRadius: 8, marginRight: 12 },
  info: { flex: 1 },
  brand: { color: "#9E9E9E", fontSize: 12, marginBottom: 2 },
  name: { color: "#222", fontWeight: "bold", fontSize: 16, marginBottom: 6 },
  metaRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  metaText: { color: "#9E9E9E", fontSize: 12 },
  metaDot: { color: "#C2C2C2", fontSize: 12 },
  priceRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  price: { color: "#222", fontWeight: "bold", fontSize: 16 },
  starsRow: { flexDirection: "row", alignItems: "center", marginLeft: 6 },
  star: { fontSize: 13, marginRight: 1 },
  starFilled: { color: "#FFC107" },
  starEmpty: { color: "#E0E0E0" },
  reviews: { color: "#9E9E9E", fontSize: 12, marginLeft: 6 },
  soldOut: { color: "#9E9E9E", fontSize: 12 },
  removeBtn: {
    width: 28,
    height: 28,
    borderRadius: 16,
    backgroundColor: "#FF3E3E",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  removeBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    lineHeight: 16,
  },
  newBadgePill: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#222",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  newText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  discountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#FF3E3E",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  discountText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  emptyText: { color: "#9E9E9E", textAlign: "center", paddingVertical: 40 },
});

const tabIcons = [
  {
    name: "Home",
    icon: require("../assets/Icon/home.png"),
    iconActive: require("../assets/Icon/home-klik.png"),
  },
  {
    name: "Shop",
    icon: require("../assets/Icon/shop.png"),
    iconActive: require("../assets/Icon/shop-klik.png"),
  },
  {
    name: "Bag",
    icon: require("../assets/Icon/Bag.png"),
    iconActive: require("../assets/Icon/Bag-klik.png"),
  },
  {
    name: "Favorites",
    icon: require("../assets/Icon/favorit.png"),
    iconActive: require("../assets/Icon/favorit-klik.png"),
  },
  {
    name: "Profile",
    icon: require("../assets/Icon/profile.png"),
    iconActive: require("../assets/Icon/profile-klik.png"),
  },
];
