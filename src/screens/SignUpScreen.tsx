import React, { useMemo, useState } from 'react';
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
import { spacing, radius } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { isValidEmail, isNonEmpty } from '../utils/validation';
import { AppText } from '../components/AppText';
import { Input, Button } from '../components/TextInput';
import { RootStackParamList } from '../navigation/RootNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'SignUp'>;

export function SignUpScreen() {
  const { theme } = useSettings();
  const navigation = useNavigation<NavProp>();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const nameError = submitted && !isNonEmpty(fullName) ? 'Full name is required.' : null;
  const emailError = submitted && !isValidEmail(email) ? 'Enter a valid email address.' : null;
  const passwordError = submitted && !isNonEmpty(password) ? 'Password is required.' : null;
  const confirmError = useMemo(() => {
    if (!submitted) return null;
    if (!isNonEmpty(confirm)) return 'Please confirm your password.';
    if (confirm !== password) return 'Passwords do not match.';
    return null;
  }, [submitted, confirm, password]);

  const handleSignUp = async () => {
    setSubmitted(true);
    if (
      !isNonEmpty(fullName) ||
      !isValidEmail(email) ||
      !isNonEmpty(password) ||
      confirm !== password
    ) {
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setDone(true);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.surfaceBackground }]}>
      <View style={[styles.topBar, { backgroundColor: theme.primary }]} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoBox}>
            <AppText variant="headlineLgMobile" color={theme.onPrimary} style={styles.bold}>
              DevCorp
            </AppText>
          </View>
          <AppText variant="headlineLgMobile" style={styles.center}>
            Create Account
          </AppText>

          <View style={styles.form}>
            <Input
              value={fullName}
              onChangeText={setFullName}
              placeholder="Full Name"
              icon="person"
              error={nameError}
            />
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
            <Input
              value={confirm}
              onChangeText={setConfirm}
              placeholder="Confirm Password"
              icon="lock"
              secureTextEntry
              error={confirmError}
            />

            <AppText
              variant="labelMd"
              color={theme.textSecondary}
              style={styles.terms}
            >
              By signing up, you agree to DevCorp's Terms of Service and Privacy
              Policy.
            </AppText>

            {done ? (
              <View style={styles.successBanner}>
                <MaterialIcons name="check-circle" size={20} color={theme.secondary} />
                <AppText variant="bodyMd" color={theme.secondary} style={styles.successText}>
                  Account created! You can now log in.
                </AppText>
              </View>
            ) : null}

            <Button
              label={loading ? 'Creating…' : 'Sign Up'}
              onPress={handleSignUp}
              loading={loading}
              disabled={loading || done}
            />
          </View>

          <View style={styles.footer}>
            <AppText variant="bodyMd" color={theme.textPrimary}>
              Already have an account?{' '}
            </AppText>
            <Pressable
              onPress={() => navigation.navigate('Login')}
              hitSlop={8}
            >
              <AppText variant="labelLg" color={theme.primary} style={styles.bold}>
                Log In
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
  topBar: {
    height: 4,
    width: '100%',
    opacity: 0.1,
  },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.marginPage,
    paddingTop: 48,
    paddingBottom: 32,
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: radius.lg,
    backgroundColor: '#24389c',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  center: {
    textAlign: 'center',
    marginBottom: 24,
  },
  form: {
    width: '100%',
    gap: 16,
  },
  terms: {
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radius.lg,
    backgroundColor: '#91f78e33',
  },
  successText: {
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