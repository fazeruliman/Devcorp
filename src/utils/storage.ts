import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'devcorp.token';
const FALLBACK_KEY = 'devcorp.token.fallback';

type SetFn = (k: string, v: string) => Promise<void>;
type GetFn = (k: string) => Promise<string | null>;
type DelFn = (k: string) => Promise<void>;

const secureSet: SetFn | null = SecureStore?.setItemAsync
  ? (k, v) => SecureStore.setItemAsync(k, v)
  : null;
const secureGet: GetFn | null = SecureStore?.getItemAsync
  ? (k) => SecureStore.getItemAsync(k)
  : null;
const secureDel: DelFn | null = SecureStore?.deleteItemAsync
  ? (k) => SecureStore.deleteItemAsync(k)
  : null;

export const tokenStorage = {
  async set(token: string): Promise<void> {
    if (secureSet) {
      try {
        await secureSet(TOKEN_KEY, token);
        await AsyncStorage.removeItem(FALLBACK_KEY);
        return;
      } catch {
        // fall back to AsyncStorage
      }
    }
    await AsyncStorage.setItem(FALLBACK_KEY, token);
  },
  async get(): Promise<string | null> {
    if (secureGet) {
      try {
        const v = await secureGet(TOKEN_KEY);
        if (v) return v;
      } catch {
        // ignore
      }
    }
    return AsyncStorage.getItem(FALLBACK_KEY);
  },
  async clear(): Promise<void> {
    if (secureDel) {
      try {
        await secureDel(TOKEN_KEY);
      } catch {
        // ignore
      }
    }
    await AsyncStorage.removeItem(FALLBACK_KEY);
  },
};