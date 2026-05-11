import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";
import Navbar from "./navbar/Navbar-List";

export default function ListTerjualScreen() {
  const [soldProducts, setSoldProducts] = useState<any[]>([]);
  const [detail, setDetail] = useState<any | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const dummyData = [
    {
      id: 1,
      name: "Nagumo waifu murah",
      price: "200.000",
      sold: 3,
      date: "13-04-2025",
      buyer: "Agus",
      address: "Jr. Kauh Sukabumi",
      phone: "0824 - 3859 - 9983",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGNUIiJGdrTObbLuPwPRK-_jW5AsdWLJzWr_sXO6rnEJRjWkty6pKgv8M&s=10",
    },
  ];

  useEffect(() => {
    setSoldProducts(dummyData);
  }, []);

  const openDetail = (item: any) => {
    setDetail(item);
    setModalVisible(true);
  };

  const closeDetail = () => {
    setDetail(null);
    setModalVisible(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f6ff", padding: 15 }}>
      <Text style={styles.title}>Daftar Terjual</Text>

      <ScrollView style={{ marginTop: 12 }}>
        {soldProducts.length === 0 ? (
          <Text style={styles.empty}>Belum ada barang terjual</Text>
        ) : (
          soldProducts.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => openDetail(item)}
            >
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sold}>Terjual {item.sold}</Text>
                <Text style={styles.price}>Rp {item.price}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* DETAIL MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Detail Penjualan</Text>

            {detail && (
              <>
                <Detail label="Nama Produk" value={detail.name} />
                <Detail label="Harga" value={`Rp ${detail.price}`} />
                <Detail label="Terjual" value={detail.sold} />
                <Detail label="Tanggal" value={detail.date} />
                <Detail label="Pembeli" value={detail.buyer} />
                <Detail label="Alamat" value={detail.address} />
                <Detail label="Nomor Tlp" value={detail.phone} />
              </>
            )}

            <TouchableOpacity style={styles.okButton} onPress={closeDetail}>
              <Text style={{ textAlign: "center", color: "#fff", fontWeight: "700" }}>
                Tutup
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Navbar />
    </View>
  );
}

const Detail = ({ label, value }: any) => (
  <View style={{ marginBottom: 8 }}>
    <Text style={{ fontSize: 13, fontWeight: "bold", color: "#333" }}>
      {label}
    </Text>
    <Text style={{ fontSize: 14, color: "#444" }}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#222",
  },

  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "#555",
    fontSize: 15,
  },

  card: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 14,
    alignItems: "center",

    // Shadow
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  image: {
    width: 75,
    height: 75,
    borderRadius: 12,
    marginRight: 12,
  },

  name: { fontWeight: "800", fontSize: 16, color: "#333" },
  sold: { marginTop: 2, color: "#666", fontSize: 13 },
  price: { marginTop: 6, color: "#ff3333", fontWeight: "bold", fontSize: 15 },

  // MODAL
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  modalCard: {
    width: "88%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 18,

    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 12,
    textAlign: "center",
    color: "#222",
  },

  okButton: {
    marginTop: 20,
    backgroundColor: "#5a6bff",
    paddingVertical: 10,
    borderRadius: 12,
  },
});