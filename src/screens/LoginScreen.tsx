import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { spacing } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';
import { AppText } from '../components/AppText';
import { Input, Button } from '../components/TextInput';
import { isValidEmail, isNonEmpty } from '../utils/validation';
import { colors } from '../constants/colors';
import { RootStackParamList } from '../navigation/RootNavigator';

export function LoginScreen() {
  const { theme } = useSettings();
  const { signIn, isAuthenticating, authError, clearError } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Login'>>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailError =
    submitted && !isValidEmail(email) ? 'Enter a valid email address.' : null;
  const passwordError =
    submitted && !isNonEmpty(password) ? 'Password is required.' : null;

  const handleSubmit = async () => {
    setSubmitted(true);
    clearError();
    if (!isValidEmail(email) || !isNonEmpty(password)) return;
    await signIn(email.trim(), password);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.surfaceBackground }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoBox}>
            <AppText variant="headlineLgMobile" color={theme.onPrimary}>
              DevCorp
            </AppText>
          </View>

          <View style={styles.heading}>
            <AppText variant="headlineLgMobile" style={styles.center}>
              Welcome Back
            </AppText>
            <AppText variant="labelLg" color={theme.textSecondary} style={styles.center}>
              Please sign in to your corporate account
            </AppText>
          </View>

          <View style={styles.form}>
            <Input
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              icon="mail"
              keyboardType="email-address"
              error={emailError}
            />
            <Input
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              icon="lock"
              secureTextEntry
              error={passwordError}
            />

            <View style={styles.forgotRow}>
              <Pressable
                hitSlop={8}
                onPress={() => navigation.navigate('ResetPassword')}
              >
                <AppText variant="labelLg" color={theme.primary}>
                  Forgot Password?
                </AppText>
              </Pressable>
            </View>

            {authError ? (
              <View style={styles.errorBanner}>
                <MaterialIcons name="error-outline" size={18} color={theme.error} />
                <AppText
                  variant="bodyMd"
                  color={theme.error}
                  style={styles.errorText}
                >
                  {authError}
                </AppText>
              </View>
            ) : null}

            <Button
              label="Login"
              onPress={handleSubmit}
              loading={isAuthenticating}
              disabled={isAuthenticating}
              icon="arrow-forward"
            />
          </View>

          <View style={styles.footer}>
            <AppText variant="labelLg" color={theme.textSecondary}>
              Don't have an account?{' '}
            </AppText>
            <Pressable hitSlop={8} onPress={() => navigation.navigate('SignUp')}>
              <AppText variant="labelLg" color={theme.primary} style={styles.bold}>
                Sign Up
              </AppText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.marginPage,
    paddingTop: 48,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  logoBox: {
    width: 128,
    height: 128,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  heading: {
    alignItems: 'center',
    marginBottom: 24,
  },
  center: {
    textAlign: 'center',
  },
  form: {
    width: '100%',
    gap: 16,
  },
  forgotRow: {
    alignItems: 'center',
    marginTop: 4,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#ffdad6',
  },
  errorText: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  bold: {
    fontWeight: '700',
  },
});