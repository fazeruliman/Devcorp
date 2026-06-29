import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme, Theme } from '../theme/theme';

interface SettingsState {
  theme: Theme;
  isDark: boolean;
  notifications: boolean;
  toggleDark: () => void;
  setDark: (v: boolean) => void;
  toggleNotifications: () => void;
}

const SettingsContext = createContext<SettingsState | undefined>(undefined);

const DARK_KEY = 'devcorp.darkMode';
const NOTIF_KEY = 'devcorp.notifications';

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      const d = await AsyncStorage.getItem(DARK_KEY);
      const n = await AsyncStorage.getItem(NOTIF_KEY);
      if (d !== null) setIsDark(d === '1');
      if (n !== null) setNotifications(n === '1');
      setHydrated(true);
    })();
  }, []);

  const persistDark = useCallback(async (v: boolean) => {
    setIsDark(v);
    await AsyncStorage.setItem(DARK_KEY, v ? '1' : '0');
  }, []);

  const persistNotif = useCallback(async (v: boolean) => {
    setNotifications(v);
    await AsyncStorage.setItem(NOTIF_KEY, v ? '1' : '0');
  }, []);

  const toggleDark = useCallback(() => {
    persistDark(!isDark);
  }, [isDark, persistDark]);

  const setDark = useCallback((v: boolean) => persistDark(v), [persistDark]);

  const toggleNotifications = useCallback(() => {
    persistNotif(!notifications);
  }, [notifications, persistNotif]);

  const theme = useMemo(() => (isDark ? darkTheme : lightTheme), [isDark]);

  const value = useMemo(
    () => ({
      theme,
      isDark,
      notifications,
      toggleDark,
      setDark,
      toggleNotifications,
    }),
    [theme, isDark, notifications, toggleDark, setDark, toggleNotifications],
  );

  if (!hydrated) {
    return null;
  }

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings(): SettingsState {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}