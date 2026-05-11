// storage/userStorage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "USER_BIO";

export type UserType = {
  name: string;
  avatar: string;
};

// data default bio admin
const defaultUser: UserType = {
  name: "Nama Blum Diubah",
  avatar: "",
};

// simpan user bio
export const saveUser = async (data: UserType): Promise<void> => {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
};

// load user bio
export const loadUser = async (): Promise<UserType> => {
  try {
    const stored = await AsyncStorage.getItem(KEY);

    if (stored) {
      return JSON.parse(stored) as UserType;
    }
  } catch (err) {
    console.warn("Failed load user bio, resetting:", err);
  }

  // jika kosong → auto buat default bio
  await saveUser(defaultUser);
  return defaultUser;
};

// update sebagian data bio
export const updateUser = async (newData: Partial<UserType>): Promise<UserType> => {
  const current = await loadUser();
  const updated: UserType = { ...current, ...newData };

  await saveUser(updated);
  return updated;
};