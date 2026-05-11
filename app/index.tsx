import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { loadUser } from "../storage/pasword";
import { Ionicons } from "@expo/vector-icons";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [loadingScreen, setLoadingScreen] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      await loadUser();
      setLoadingScreen(false);
    };
    fetchUser();
  }, []);

  const handleLogin = async () => {
    if (btnLoading) return;

    if (!email.trim() || !password.trim()) {
      return Alert.alert("Error", "Isi username dan password terlebih dahulu!");
    }

    setBtnLoading(true);

    try {
      const user = await loadUser();

      const isMatch =
        email.trim() === user.email &&
        password.trim() === user.password;

      if (!isMatch) {
        return Alert.alert("Login Failed", "Username atau password salah!");
      }

      Alert.alert("Success", "Login berhasil!");
      router.replace("/home");

    } catch (err) {
      console.log("Login Error:", err);
      Alert.alert("Error", "Terjadi kesalahan saat login.");
    } finally {
      setBtnLoading(false);
    }
  };

  if (loadingScreen) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      {/* Icon User */}
      <View style={styles.iconBox}>
        <Ionicons name="person-circle-outline" size={90} color="#5563E9" />
      </View>

      <Text style={styles.title}>Udin Shop</Text>

      {/* Username */}
      <View style={styles.inputWrapper}>
        <Ionicons name="person-outline" size={20} color="#7c7c7c" />
        <TextInput
          style={styles.input}
          placeholder="Username (admin)"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputWrapper}>
        <Ionicons name="lock-closed-outline" size={20} color="#7c7c7c" />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Password (admin123)"
          secureTextEntry={!showPass}
          value={password}
          onChangeText={setPassword}
          autoCapitalize="none"
        />

        <TouchableOpacity onPress={() => setShowPass(!showPass)}>
          <Ionicons
            name={showPass ? "eye-outline" : "eye-off-outline"}
            size={22}
            color="#7c7c7c"
          />
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity
        style={[styles.button, btnLoading && { opacity: 0.6 }]}
        onPress={handleLogin}
        disabled={btnLoading}
      >
        {btnLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Masuk</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    backgroundColor: "#f2f3ff",
  },

  iconBox: {
    marginBottom: 10,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 100,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: "900",
    marginBottom: 30,
    color: "#323A9E",
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#d9d9d9",

    // 3D soft shadow
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  input: {
    flex: 1,
    marginLeft: 10,
  },

  button: {
    width: "100%",
    paddingVertical: 14,
    backgroundColor: "#505FE1",
    borderRadius: 14,
    alignItems: "center",

    shadowColor: "#505FE1",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 17,
  },
});