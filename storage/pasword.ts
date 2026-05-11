// storage/Storage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "APP_ADMIN";

export type UserType = {
  email: string;
  password: string;
};

// akun default
const defaultUser: UserType = {
  email: "admin",
  password: "admin123",
};

// Load user
export const loadUser = async (): Promise<UserType> => {
  const json = await AsyncStorage.getItem(KEY);

  if (!json) {
    await AsyncStorage.setItem(KEY, JSON.stringify(defaultUser));
    return defaultUser;
  }

  return JSON.parse(json);
};

// Save user
export const saveUser = async (data: UserType) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
};

// Update password
export const updatePassword = async (newPassword: string) => {
  const user = await loadUser();
  const updated = { ...user, password: newPassword };
  await saveUser(updated);
  return updated;
};