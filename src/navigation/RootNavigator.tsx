import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';
import { LoginScreen } from '../screens/LoginScreen';
import { SignUpScreen } from '../screens/SignUpScreen';
import { ResetPasswordScreen } from '../screens/ResetPasswordScreen';
import { MainTabs } from './MainTabs';

export type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  ResetPassword: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AuthStack() {
  return (
    <Stack.Navigator
      key="auth"
      screenOptions={{ headerShown: false, animation: 'fade' }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator
      key="app"
      screenOptions={{ headerShown: false, animation: 'fade' }}
    >
      <Stack.Screen name="Main" component={MainTabs} />
    </Stack.Navigator>
  );
}

export function RootNavigator() {
  const { theme, isDark } = useSettings();
  const { token } = useAuth();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <NavigationContainer
        theme={{
          dark: isDark,
          colors: {
            primary: theme.primary,
            background: theme.surfaceBackground,
            card: theme.surfaceCard,
            text: theme.textPrimary,
            border: theme.outlineVariant,
            notification: theme.error,
          },
          fonts: {
            regular: {
              fontFamily: undefined,
              fontWeight: '400',
              fontStyle: 'normal',
            } as never,
            medium: {
              fontFamily: undefined,
              fontWeight: '500',
              fontStyle: 'normal',
            } as never,
            bold: {
              fontFamily: undefined,
              fontWeight: '700',
              fontStyle: 'normal' as never,
            } as never,
            heavy: { fontFamily: undefined, fontWeight: '800' } as never,
          } as never,
        }}
      >
        {token ? <AppStack /> : <AuthStack />}
      </NavigationContainer>
    </>
  );
}