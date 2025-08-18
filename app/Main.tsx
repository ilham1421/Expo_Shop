import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFavorites } from "./context/FavoritesContext";
import { productsNew, productsSale } from "./data/catalog";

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

// productsNew & productsSale now come from ./data/catalog

const Main = () => {
  const [activeTab, setActiveTab] = useState(0);
  const { add, has } = useFavorites();
  const [sizeModal, setSizeModal] = useState<{ visible: boolean; id?: string }>(
    { visible: false }
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const openSizePicker = (id: string) => {
    setSelectedSize(null);
    setSizeModal({ visible: true, id });
  };
  const addToFavorites = () => {
    if (sizeModal.id) {
      add(sizeModal.id, selectedSize || undefined);
      setSizeModal({ visible: false });
      router.push("/favorites");
    }
  };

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

  // Heart press opens bottom sheet to select size before adding to favorites

  const renderSaleCard = (item: (typeof productsSale)[0]) => (
    <View style={styles.saleCard}>
      <Image source={item.image} style={styles.saleImage} resizeMode="cover" />
      <View style={styles.discountBadgeSale}>
        <Text style={styles.discountText}>{item.discount}</Text>
      </View>
      <TouchableOpacity
        style={styles.heartSale}
        onPress={() => openSizePicker(item.id)}
      >
        <Image
          source={
            has(item.id)
              ? require("../assets/Icon/favorit-klik.png")
              : require("../assets/Icon/favorit.png")
          }
          style={styles.heartIconSale}
        />
      </TouchableOpacity>
      <View style={styles.ratingRowSale}>
        {renderStars(item.rating)}
        <Text style={styles.reviews}>({item.reviews})</Text>
      </View>
      <Text style={styles.saleBrand}>{item.brand}</Text>
      <Text style={styles.saleName}>{item.name}</Text>
      <View style={styles.priceRowSale}>
        <Text style={styles.oldPrice}>{item.oldPrice}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
    </View>
  );

  const renderProductCard = (item: (typeof productsNew)[0]) => (
    <View style={styles.productCard}>
      <Image
        source={item.image}
        style={styles.productImage}
        resizeMode="cover"
      />
      {item.isNew && (
        <View style={styles.newBadgePill}>
          <Text style={styles.newText}>NEW</Text>
        </View>
      )}
      <TouchableOpacity
        style={styles.heartSale}
        onPress={() => openSizePicker(item.id)}
      >
        <Image
          source={
            has(item.id)
              ? require("../assets/Icon/favorit-klik.png")
              : require("../assets/Icon/favorit.png")
          }
          style={styles.heartIconSale}
        />
      </TouchableOpacity>
      <Text style={styles.saleBrand}>{item.brand}</Text>
      <Text style={styles.saleName}>{item.name}</Text>
      {item.price ? (
        <View style={styles.priceRowSale}>
          <Text style={styles.price}>{item.price}</Text>
        </View>
      ) : null}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.page2Container}>
          {/* Banner Street Clothes */}
          <View style={styles.streetBannerCard}>
            <Image
              source={require("../assets/images/street-clothes.jpg")}
              style={styles.streetBannerImage}
              resizeMode="cover"
            />
            <View style={styles.streetBannerOverlay}>
              <Text style={styles.streetBannerTitle}>Street clothes</Text>
            </View>
          </View>

          {/* Sale Section */}
          <View style={styles.sectionHeaderRow}>
            <View>
              <Text style={styles.sectionTitle}>Sale</Text>
              <Text style={styles.sectionSubtitle}>Super summer sale</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.saleList}
            contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
          >
            {productsSale.map((item) => (
              <View key={item.id}>{renderSaleCard(item)}</View>
            ))}
          </ScrollView>

          {/* New Section */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>New</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View all</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.sectionSubtitle}>
            You've never seen it before!
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.productList}
            contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
          >
            {productsNew.map((item) => (
              <View key={item.id}>{renderProductCard(item)}</View>
            ))}
          </ScrollView>
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Bottom Sheet: Select size and add to favorites (overlay) */}
      {sizeModal.visible && (
        <View style={styles.overlay}>
          <TouchableOpacity
            style={styles.overlayBackdrop}
            onPress={() => setSizeModal({ visible: false })}
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Select size</Text>
            <View style={styles.sizeGrid}>
              {["XS", "S", "M", "L", "XL"].map((s) => {
                const isSelected = selectedSize === s;
                return (
                  <TouchableOpacity
                    key={s}
                    style={[
                      styles.sizeBtn,
                      isSelected && styles.sizeBtnSelected,
                    ]}
                    onPress={() => setSelectedSize(s)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.sizeBtnText,
                        isSelected && styles.sizeBtnTextSelected,
                      ]}
                    >
                      {s}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <TouchableOpacity style={styles.sizeInfoRow}>
              <Text style={styles.sizeInfoText}>Size info</Text>
              <Text style={styles.sizeInfoChevron}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addFavCta} onPress={addToFavorites}>
              <Text style={styles.addFavCtaText}>ADD TO FAVORITES</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Tab Bar */}
      <View style={styles.tabBar}>
        {tabIcons.map((tab, idx) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabItem}
            onPress={() => {
              setActiveTab(idx);
              if (tab.name === "Favorites") {
                router.push("/favorites");
              }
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
};

const styles = StyleSheet.create({
  sheetBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "flex-end",
  },
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    zIndex: 1000,
    elevation: 50,
    justifyContent: "flex-end",
  },
  overlayBackdrop: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 24,
    elevation: 20,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 56,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#E0E0E0",
    marginBottom: 10,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
    marginBottom: 12,
  },
  sizeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  sizeBtn: {
    width: "30%",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  sizeBtnSelected: {
    borderColor: "#E53935",
    backgroundColor: "#FDEAEA",
  },
  sizeBtnText: { color: "#222", fontWeight: "600" },
  sizeBtnTextSelected: { color: "#E53935" },
  sizeInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#F0F0F0",
    marginTop: 6,
    marginBottom: 16,
  },
  sizeInfoText: { color: "#222", fontWeight: "600" },
  sizeInfoChevron: { color: "#C2C2C2", fontSize: 22, lineHeight: 22 },
  addFavCta: {
    backgroundColor: "#E53935",
    borderRadius: 28,
    paddingVertical: 14,
    alignItems: "center",
    marginHorizontal: 8,
    shadowColor: "#E53935",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  addFavCtaText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  page2Container: {
    backgroundColor: "#fff",
  },
  saleCard: {
    width: 160,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginRight: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    position: "relative",
    alignItems: "flex-start",
  },
  saleImage: {
    width: "100%",
    height: 140,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: "#f6f6f6",
  },
  discountBadgeSale: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#FF3E3E",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    zIndex: 2,
    minWidth: 38,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF3E3E",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 2,
  },
  viewAll: {
    color: "#FF3E3E",
    fontWeight: "bold",
    fontSize: 14,
    alignSelf: "flex-end",
  },
  saleList: {
    marginBottom: 8,
    paddingLeft: 16,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#F3F3F3",
  },
  bannerCard: {
    width: "100%",
    height: 240,
    borderRadius: 0,
    overflow: "hidden",
    marginBottom: 0,
    backgroundColor: "#fff",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    borderRadius: 0,
  },
  bannerOverlay: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: "100%",
    padding: 24,
    backgroundColor: "rgba(0,0,0,0.3)",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-end",
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 12,
  },
  bannerButton: {
    backgroundColor: "#FF3E3E",
    borderRadius: 24,
    paddingHorizontal: 32,
    paddingVertical: 10,
    alignSelf: "flex-start",
  },
  bannerButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  streetBannerCard: {
    width: "100%",
    height: 200,
    borderRadius: 0,
    overflow: "hidden",
    marginBottom: 0,
    backgroundColor: "#fff",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  streetBannerImage: {
    width: "100%",
    height: "100%",
    borderRadius: 0,
  },
  streetBannerOverlay: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: "100%",
    padding: 24,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  streetBannerTitle: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 0,
  },
  discountText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  heartSale: {
    position: "absolute",
    right: 12,
    top: 118,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#EEEEEE",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 3,
  },
  heartIconSale: {
    width: 20,
    height: 20,
  },
  ratingRowSale: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 4,
    marginLeft: 2,
  },
  starsRow: { flexDirection: "row", alignItems: "center", marginRight: 6 },
  star: { fontSize: 13, marginRight: 1 },
  starFilled: { color: "#FFC107" },
  starEmpty: { color: "#E0E0E0" },
  rating: {
    color: "#222",
    fontSize: 13,
    marginRight: 2,
    fontWeight: "bold",
  },
  reviews: {
    color: "#9E9E9E",
    fontSize: 12,
    marginLeft: 4,
    marginRight: 4,
  },
  saleBrand: {
    fontSize: 12,
    color: "#9E9E9E",
    marginBottom: 2,
    marginLeft: 2,
  },
  saleName: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#222",
    marginBottom: 2,
    marginLeft: 2,
  },
  priceRowSale: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
    marginLeft: 2,
  },
  oldPrice: {
    color: "#9E9E9E",
    textDecorationLine: "line-through",
    marginRight: 8,
    fontSize: 13,
  },
  price: {
    color: "#FF3E3E",
    fontWeight: "bold",
    fontSize: 15,
  },
  productList: {
    marginBottom: 8,
    paddingLeft: 16,
  },
  productCard: {
    width: 160,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginRight: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    position: "relative",
    alignItems: "flex-start",
  },
  productImage: {
    width: "100%",
    height: 140,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: "#f6f6f6",
  },
  newBadgePill: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#222",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    zIndex: 2,
  },
  newText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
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
});

export default Main;
