import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "PRODUCT_DATA";

export const saveProducts = async (products: any[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (e) {
    console.log("Gagal menyimpan:", e);
  }
};

export const loadProducts = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.log("Gagal memuat:", e);
    return [];
  }
};
