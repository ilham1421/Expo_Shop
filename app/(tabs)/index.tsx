import { router } from "expo-router";
import React from "react";
import {
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Brand */}
        <View style={styles.header}>
          <Text style={styles.brand}>Hamthreads</Text>
          <Text style={styles.tagline}>Premium Fashion</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.heroWrap}>
          <ImageBackground
            source={require("../../assets/images/fasion-sale.png")}
            resizeMode="cover"
            style={styles.hero}
          >
            <View style={styles.overlay} />
            <View style={styles.heroContent}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>NEW COLLECTION</Text>
              </View>
              <Text style={styles.title}>Discover Your Style</Text>
              <Text style={styles.subtitle}>
                Trendy outfits crafted for comfort and confidence.
              </Text>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => router.push("/SignUp")}
                activeOpacity={0.9}
              >
                <Text style={styles.primaryBtnText}>Get Started</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => router.push("/Login")}
                style={styles.secondaryBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.secondaryBtnText}>Login</Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        {/* Features Row */}
        <View style={styles.featuresRow}>
          <View style={styles.featureCard}>
            <View style={styles.featureIconWrap}>
              <Image
                source={require("../../assets/Icon/Bag.png")}
                style={styles.featureIcon}
              />
            </View>
            <View style={styles.featureTextWrap}>
              <Text style={styles.featureTitle}>Free Shipping</Text>
              <Text style={styles.featureSub}>On orders over $50</Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <View style={styles.featureIconWrap}>
              <Image
                source={require("../../assets/Icon/shop.png")}
                style={styles.featureIcon}
              />
            </View>
            <View style={styles.featureTextWrap}>
              <Text style={styles.featureTitle}>Secure Payment</Text>
              <Text style={styles.featureSub}>100% protected</Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <View style={styles.featureIconWrap}>
              <Image
                source={require("../../assets/Icon/favorit.png")}
                style={styles.featureIcon}
              />
            </View>
            <View style={styles.featureTextWrap}>
              <Text style={styles.featureTitle}>Easy Returns</Text>
              <Text style={styles.featureSub}>Within 14 days</Text>
            </View>
          </View>
        </View>

        {/* Category Chips */}
        <View style={styles.chipsRow}>
          <View style={[styles.chip, styles.chipActive]}>
            <Text style={[styles.chipText, styles.chipTextActive]}>Women</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Men</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Kids</Text>
          </View>
        </View>

        {/* Collections */}
        <View style={styles.collectionsWrap}>
          <View style={styles.collectionsHeader}>
            <Text style={styles.sectionTitle}>Collections</Text>
            <TouchableOpacity onPress={() => router.push("/Main")}>
              <Text style={styles.sectionLink}>Shop all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.collectionRow}>
            <TouchableOpacity
              style={styles.collectionTile}
              activeOpacity={0.9}
              onPress={() => router.push("/Main")}
            >
              <ImageBackground
                source={require("../../assets/images/product1.jpg")}
                style={styles.collectionImage}
                imageStyle={styles.collectionImageRadius}
                resizeMode="cover"
              >
                <View style={styles.collectionOverlay} />
                <Text style={styles.collectionText}>Women</Text>
              </ImageBackground>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.collectionTile}
              activeOpacity={0.9}
              onPress={() => router.push("/Main")}
            >
              <ImageBackground
                source={require("D:\\Lab\\lab_AKB\\expo_IlhamTugasAkhir\\Expo_Kelompok_Ilham\\assets\\images\\brand-new\\brand-new2.png")}
                style={styles.collectionImage}
                imageStyle={styles.collectionImageRadius}
                resizeMode="cover"
              >
                <View style={styles.collectionOverlay} />
                <Text style={styles.collectionText}>Men</Text>
              </ImageBackground>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },
  scrollContent: {
    paddingBottom: 16,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 6,
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  brand: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#111",
  },
  tagline: {
    fontSize: 12,
    color: "#666",
  },
  heroWrap: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: "hidden",
    elevation: 2,
    backgroundColor: "#000",
    marginHorizontal: 16,
    marginTop: 6,
  },
  hero: {
    height: 480,
    width: "100%",
    justifyContent: "flex-end",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.28)",
  },
  heroContent: {
    padding: 20,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 10,
  },
  badgeText: {
    fontSize: 12,
    letterSpacing: 1,
    color: "#111",
    fontWeight: "600",
  },
  title: {
    fontSize: 36,
    color: "#fff",
    fontWeight: "800",
    lineHeight: 42,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#f0f0f0",
    lineHeight: 22,
    marginBottom: 14,
  },
  primaryBtn: {
    backgroundColor: "#e53935",
    alignSelf: "flex-start",
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 22,
    shadowColor: "#e53935",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  secondaryBtn: {
    alignSelf: "flex-start",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.85)",
    borderRadius: 28,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  secondaryBtnText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  featuresRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  featureCard: {
    flex: 1,
    backgroundColor: "#fff",
    marginHorizontal: 6,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  featureIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f9e1e0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  featureIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  featureTextWrap: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111",
  },
  featureSub: {
    fontSize: 11,
    color: "#666",
    marginTop: 2,
  },
  chipsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 999,
    marginRight: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  chipActive: {
    backgroundColor: "#111",
  },
  chipText: {
    color: "#111",
    fontWeight: "600",
    fontSize: 13,
  },
  chipTextActive: {
    color: "#fff",
  },
  collectionsWrap: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  collectionsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111",
  },
  sectionLink: {
    fontSize: 12,
    color: "#e53935",
    fontWeight: "700",
  },
  collectionRow: {
    flexDirection: "row",
    gap: 12,
  },
  collectionTile: {
    flex: 1,
    height: 160,
  },
  collectionImage: {
    flex: 1,
    justifyContent: "flex-end",
  },
  collectionImageRadius: {
    borderRadius: 16,
  },
  collectionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.12)",
    borderRadius: 16,
  },
  collectionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
    padding: 14,
  },
});

export default WelcomeScreen;
