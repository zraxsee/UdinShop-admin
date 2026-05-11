import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  View,
} from "react-native";
import { loadUser, updatePassword } from "../storage/pasword";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function ChangePasswordScreen() {
  const router = useRouter();
  const [passwordOld, setPasswordOld] = useState("");
  const [passwordNew, setPasswordNew] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  // Semua kolom mata silang default
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleConfirm = async () => {
    if (loading) return;

    const oldPass = passwordOld.trim();
    const newPass = passwordNew.trim();
    const confirmPass = passwordConfirm.trim();

    if (!oldPass || !newPass || !confirmPass) {
      return Alert.alert("Error", "Isi semua field terlebih dahulu.");
    }

    setLoading(true);
    try {
      const user = await loadUser();
      if (!user) return Alert.alert("Error", "User tidak ditemukan");

      if (oldPass !== user.password) {
        setLoading(false);
        return Alert.alert("Error", "Password lama salah!");
      }

      if (newPass.length < 4) {
        setLoading(false);
        return Alert.alert("Error", "Password baru minimal 4 karakter!");
      }

      if (newPass === oldPass) {
        setLoading(false);
        return Alert.alert("Error", "Password baru tidak boleh sama!");
      }

      if (newPass !== confirmPass) {
        setLoading(false);
        return Alert.alert("Error", "Konfirmasi password tidak cocok!");
      }

      await updatePassword(newPass);
      Alert.alert("Success", "Password berhasil diubah!");
      router.back();
    } catch (err) {
      console.error("ChangePass error:", err);
      Alert.alert("Error", "Gagal mengubah password.");
    } finally {
      setLoading(false);
    }
  };

  const renderPasswordInput = (
    value: string,
    setValue: (val: string) => void,
    placeholder: string,
    show: boolean,
    setShow: (val: boolean) => void
  ) => (
    <View style={styles.inputWrapper}>
      <TextInput
        secureTextEntry={!show}
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        value={value}
        onChangeText={setValue}
      />
      <TouchableOpacity
        style={styles.eyeBtn}
        onPress={() => setShow(!show)}
      >
        <MaterialCommunityIcons
          name={show ? "eye-outline" : "eye-off-outline"}
          size={22}
          color="#555"
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Back button */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <MaterialCommunityIcons name="arrow-left" size={22} color="#505FE1" />
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Ubah Password</Text>

      {renderPasswordInput(passwordOld, setPasswordOld, "Password Lama", showOld, setShowOld)}
      {renderPasswordInput(passwordNew, setPasswordNew, "Password Baru", showNew, setShowNew)}
      {renderPasswordInput(passwordConfirm, setPasswordConfirm, "Konfirmasi Password Baru", showConfirm, setShowConfirm)}

      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.7 }]}
        onPress={handleConfirm}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Simpan</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#f5f6ff",
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backText: {
    marginLeft: 6,
    fontSize: 16,
    color: "#505FE1",
    fontWeight: "600",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#323A9E",
    marginBottom: 25,
  },
  inputWrapper: {
    position: "relative",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 2,
  },
  eyeBtn: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  button: {
    backgroundColor: "#505FE1",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#505FE1",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});