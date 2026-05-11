import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { useRouter } from "expo-router";
import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";

import { loadProducts } from "../storage/productStorage";
import { loadUser } from "../storage/userStorage";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const formatCurrency = (num) => {
  if (!num) return "-";
  return "Rp" + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

export default function App() {
  const router = useRouter();

  const goToBarang = () => router.push("/barang");
  const goToList = () => router.push("/list");
  const goToPesanan = () => router.push("/pesanan");
  const goToSaya = () => router.push("/saya");
  const goToBeranda = () => router.push("/home");

  const [products, setProducts] = useState([]);
  const [user, setUser] = useState({ name: "", bio: "", avatar: "" });
  const [selected, setSelected] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  const openDetail = (item) => {
    setSelected(item);
    setShowDetail(true);
  };

  const closeWindow = () => {
    setShowDetail(false);
    setSelected(null);
  };

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        const productData = await loadProducts();
        setProducts(productData);

        const userData = await loadUser();
        if (userData) setUser(userData);
      };
      loadData();
    }, [])
  );

  const renderProduct = ({ item }) => {
    const hasImage = item.image && item.image.length > 0;

    return (
      <TouchableOpacity style={styles.productCard} onPress={() => openDetail(item)}>
        {hasImage ? (
          <Image source={{ uri: item.image }} style={styles.productImage} />
        ) : (
          <View style={[styles.productImage, styles.imagePlaceholder]}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}

        <View style={styles.productRight}>
          <Text style={styles.productTitle}>{item.name}</Text>

          <View style={styles.metaRow}>
            <Feather name="eye" size={14} color="#666" />
            <Text style={styles.metaText}>0</Text>
          </View>

          <Text style={styles.stockText}>Stok {item.stock}</Text>
          <Text style={styles.priceText}>{formatCurrency(item.price)}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.logoText}>UDIN SHOP</Text>
          <View style={styles.headerIcons} />
        </View>

        <View style={styles.profileRow}>
          <Image
            source={{ uri: user.avatar || "https://via.placeholder.com/100" }}
            style={styles.avatar}
          />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.profileName}>{user.name}</Text>
            <Text style={styles.profileSub}>{user.bio}</Text>
          </View>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statsInner}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Terjual</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{products.length}</Text>
              <Text style={styles.statLabel}>Produk</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{formatCurrency(600000)}</Text>
              <Text style={styles.statLabel}>RP</Text>
            </View>
          </View>
        </View>

        <View style={styles.listWrapper}>
          <FlatList
            data={products}
            keyExtractor={(i) => i.id}
            renderItem={renderProduct}
            contentContainerStyle={{ paddingVertical: 12, paddingBottom: 90 }}
            showsVerticalScrollIndicator={false}
          />
        </View>
        
        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tabBtn} onPress={goToBarang}>
            <MaterialCommunityIcons name="cube-outline" size={22} color="#666" />
            <Text style={styles.tabLabelGray}>Barang</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabBtn} onPress={goToList}>
            <MaterialCommunityIcons name="view-list-outline" size={22} color="#666" />
            <Text style={styles.tabLabelGray}>List</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabBtn} onPress={goToBeranda}>
            <MaterialCommunityIcons name="home-outline" size={22} color="#4b4bff" />
            <Text style={styles.tabLabel}>Beranda</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabBtn} onPress={goToPesanan}>
            <MaterialCommunityIcons name="cart-outline" size={22} color="#666" />
            <Text style={styles.tabLabelGray}>Pesanan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabBtn} onPress={goToSaya}>
            <MaterialCommunityIcons name="account-circle-outline" size={22} color="#666" />
            <Text style={styles.tabLabelGray}>Saya</Text>
          </TouchableOpacity>
        </View>

        {showDetail && selected && (
          <View style={styles.popupOverlay}>
            <View style={styles.popupWindow}>
              <View style={styles.popupHeader}>
                <TouchableOpacity onPress={closeWindow}>
                  <Feather name="arrow-left" size={22} color="#333" />
                </TouchableOpacity>
                <Text style={styles.popupTitle}>Detail Produk</Text>
                <View style={{ width: 22 }} />
              </View>

              <ScrollView style={{ flex: 1 }}>
                <Image
                  source={{ uri: selected.image }}
                  style={[styles.popupImage, { width: SCREEN_WIDTH, height: SCREEN_WIDTH * 0.6 }]}
                />
                <Text style={styles.popupName}>{selected.name}</Text>
                <Text style={styles.popupPrice}>{formatCurrency(selected.price)}</Text>
                <Text style={styles.popupStock}>Stok {selected.stock}</Text>

                <View style={styles.popupBox}>
                  <Text style={styles.boxTitle}>Deskripsi</Text>
                  <Text style={styles.boxText}>{selected.desc || "Tidak ada deskripsi"}</Text>
                </View>

                <View style={{ height: 40 }} />
              </ScrollView>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const BORDER_COLOR = "#6e6cff";

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f5f6ff" },
  container: { flex: 1, marginHorizontal: 14 },

  header: {
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 9,
  },
  logoText: { fontSize: 20, fontWeight: "700", letterSpacing: 1, color: "#222" },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    marginBottom: 4,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.6,
    borderColor: "#ddd",
  },
  profileName: { fontSize: 17, fontWeight: "700", color: "#222" },
  profileSub: { fontSize: 13, color: "#777", marginTop: 2 },

  statsCard: {
    borderWidth: 1.2,
    borderColor: "#d0d2ff",
    borderRadius: 14,
    padding: 14,
    backgroundColor: "#fff",
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  statsInner: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
    width: (SCREEN_WIDTH - 56) / 3,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4b4bff",
  },
  statLabel: { fontSize: 12, color: "#555", marginTop: 4 },

  listWrapper: {
    flex: 1,
    borderWidth: 1.2,
    borderColor: "#d0d2ff",
    borderRadius: 14,
    padding: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  productCard: {
    flexDirection: "row",
    marginBottom: 14,
    borderRadius: 12,
    backgroundColor: "#fdfdfd",
    padding: 10,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  productImage: {
    width: 96,
    height: 80,
    borderRadius: 10,
    backgroundColor: "#ddd",
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: { color: "#777", fontSize: 12 },

  productRight: { flex: 1, paddingLeft: 12 },
  productTitle: { fontSize: 15, fontWeight: "700", color: "#222" },
  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  metaText: { color: "#666", fontSize: 13 },
  stockText: { color: "#666", fontSize: 13, marginTop: 4 },
  priceText: { color: "#d40000", fontWeight: "700", marginTop: 8 },

  tabBar: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 12,
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e6e6e6",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },

  tabBtn: { alignItems: "center", justifyContent: "center" },
  tabLabel: { fontSize: 11, color: "#4b4bff", marginTop: 2 },
  tabLabelGray: { fontSize: 11, color: "#777", marginTop: 2 },

  // ==================
  // POPUP STYLE
  // ==================
  popupOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "flex-end",
    paddingBottom: 4,
  },

  popupWindow: {
    height: "86%",
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 14,
  },

  popupHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#ececec",
    backgroundColor: "#fff",
  },

  popupTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#111",
    letterSpacing: 0.5,
  },

  popupImage: {
    backgroundColor: "#f0f0f0",
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    resizeMode: "cover",
  },

  popupName: {
    fontSize: 21,
    fontWeight: "800",
    paddingHorizontal: 18,
    marginTop: 16,
    color: "#1b1b1b",
  },

  popupPrice: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ff3b30",
    paddingHorizontal: 18,
    marginTop: 6,
  },

  popupStock: {
    fontSize: 15,
    paddingHorizontal: 18,
    marginTop: 4,
    color: "#666",
  },

  popupBox: {
    marginTop: 20,
    padding: 18,
    marginHorizontal: 14,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e1e3ff",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },

  boxTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
    color: "#222",
  },

  boxText: {
    fontSize: 14,
    color: "#444",
    lineHeight: 21,
  },
});