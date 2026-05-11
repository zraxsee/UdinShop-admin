import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import Navbar from "./navbar/Navbar-Pesanan";

export default function PesananScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);

  const dummyData = [
    {
      id: 1,
      buyer: "Cut Anin",
      note: "Rapi ya Kak",
      design: "Sesuai Gambar",
      product: "Stiker",
      date: "29 Apr, 13:45",
      deadline: "30 Apr",
      price: "10.000",
      status: "Done",
    },
    {
      id: 2,
      buyer: "Rani Febi",
      note: "Warna Pastel",
      design: "Full Custom",
      product: "NameTag",
      date: "28 Apr, 09:20",
      deadline: "01 Mei",
      price: "15.000",
      status: "Done",
    },
  ];

  const openDetail = (item: any) => {
    setSelected(item);
    setModalVisible(true);
  };

  const closeDetail = () => {
    setSelected(null);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pesanan</Text>

      <ScrollView style={{ marginTop: 15 }}>
        {dummyData.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.rowSpace}>
              <Text style={styles.name}>{item.buyer}</Text>
              <TouchableOpacity onPress={() => openDetail(item)}>
                <Text style={styles.detailText}>Detail ></Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.time}>{item.date}</Text>
            <View style={styles.line} />
            <Text style={styles.price}>Rp {item.price}</Text>
          </View>
        ))}
      </ScrollView>

      {/* MODAL DETAIL */}
      <Modal visible={modalVisible} animationType="fade" transparent>
        <View style={styles.overlay}>
          <View style={styles.detailBox}>
            <Text style={styles.detailTitle}>Detail Pesanan</Text>

            {selected && (
              <View style={{ marginTop: 8 }}>
                <DetailRow label="Di pesan oleh" value={selected.buyer} />
                <DetailRow label="Produk" value={selected.product} />
                <DetailRow label="Catatan" value={selected.note} />
                <DetailRow label="Desain" value={selected.design} />
                <DetailRow label="Deadline" value={selected.deadline} />
                <DetailRow label="Status" value={selected.status} />
                <DetailRow label="Harga" value={`Rp ${selected.price}`} />
              </View>
            )}

            <TouchableOpacity style={styles.btnClose} onPress={closeDetail}>
              <Text style={styles.btnCloseText}>Tutup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Navbar />
    </View>
  );
}

const DetailRow = ({ label, value }: any) => (
  <View style={{ marginBottom: 10 }}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6ff",
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  rowSpace: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: {
    color: "#4b4bff",
    fontWeight: "700",
    fontSize: 16,
  },
  detailText: {
    color: "#888",
    fontSize: 13,
  },
  time: {
    color: "#777",
    marginTop: 6,
    fontSize: 12,
  },
  line: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ff3b30",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.45)",
    paddingHorizontal: 15,
  },
  detailBox: {
    width: "100%",
    maxHeight: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 6,
  },
  label: {
    color: "#777",
    fontSize: 13,
    marginBottom: 2,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  btnClose: {
    marginTop: 20,
    backgroundColor: "#4b4bff",
    paddingVertical: 10,
    borderRadius: 12,
  },
  btnCloseText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 15,
  },
});