import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Navbar from "./navbar/Navbar-saya";
import { useRouter } from "expo-router";
import { loadUser } from "../storage/userStorage";

export default function Saya() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    loadUser().then(setUser);
  }, []);

  const logout = () => router.push("/");
  const password = () => router.push("/pasword");
  const editBio = () => router.push("/bio");

  if (!user) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Saya</Text>

      <View style={styles.profileContainer}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
      </View>

      <TouchableOpacity style={styles.menuBtn} onPress={password}>
        <MaterialCommunityIcons name="lock-outline" size={20} color="#555" />
        <Text style={styles.menuText}>Ubah Password</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuBtn} onPress={editBio}>
        <MaterialCommunityIcons name="account-edit" size={20} color="#555" />
        <Text style={styles.menuText}>Ubah Bio</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>

      <Navbar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6ff",
    alignItems: "center",
    paddingTop: 60,
    shadowColor: "#000",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 25,
    alignSelf: "flex-start",
    marginLeft: 25,
    color: "#222",
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
    color: "#222",
  },
  menuBtn: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    padding: 14,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
  menuText: {
    fontSize: 15,
    marginLeft: 12,
    color: "#333",
    fontWeight: "600",
  },
  logoutBtn: {
    marginTop: 40,
    width: "50%",
    backgroundColor: "#ff3b30",
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: "#ff3b30",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
});