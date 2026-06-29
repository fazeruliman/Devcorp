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
import { spacing, radius } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { isValidEmail } from '../utils/validation';
import { AppText } from '../components/AppText';
import { Card } from '../components/Card';
import { Input, Button } from '../components/TextInput';
import { RootStackParamList } from '../navigation/RootNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'ResetPassword'>;

export function ResetPasswordScreen() {
  const { theme } = useSettings();
  const navigation = useNavigation<NavProp>();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const emailError =
    submitted && !isValidEmail(email) ? 'Enter a valid email address.' : null;

  const handleSend = async () => {
    setSubmitted(true);
    if (!isValidEmail(email)) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSent(true);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.surfaceBackground }]}>
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        <View style={styles.logoBox}>
          <AppText variant="headlineLgMobile" color={theme.onPrimary}>
            DevCorp
          </AppText>
        </View>
        <AppText variant="headlineLgMobile" color={theme.onPrimary}>
          Reset Password
        </AppText>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Card style={[styles.card, { backgroundColor: theme.surfaceCard }]}>
            <AppText
              variant="bodyMd"
              color={theme.textSecondary}
              style={styles.desc}
            >
              Enter your email address and we'll send you instructions to reset
              your password.
            </AppText>

            <Input
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              icon="mail"
              keyboardType="email-address"
              error={emailError}
            />

            {sent ? (
              <View style={styles.successBanner}>
                <MaterialIcons name="check-circle" size={20} color={theme.secondary} />
                <AppText variant="bodyMd" color={theme.secondary} style={styles.successText}>
                  Reset link sent! Check your inbox.
                </AppText>
              </View>
            ) : null}

            <Button
              label={sending ? 'Sending…' : sent ? 'Link Sent' : 'Send Reset Link'}
              onPress={handleSend}
              loading={sending}
              disabled={sending || sent}
              icon="send"
            />
          </Card>

          <Pressable
            onPress={() => navigation.navigate('Login')}
            style={styles.backLink}
            hitSlop={8}
          >
            <MaterialIcons name="arrow-back" size={18} color={theme.primary} />
            <AppText variant="labelLg" color={theme.primary} style={styles.bold}>
              Back to Login
            </AppText>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    height: 160,
    paddingTop: 48,
    paddingHorizontal: spacing.marginPage,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  logoBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    marginBottom: 16,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.marginPage,
    paddingBottom: 40,
    marginTop: 8,
    zIndex: 2,
  },
  card: {
    padding: 24,
    paddingTop: 32,
    marginBottom: 24,
    gap: 20,
  },
  desc: {
    textAlign: 'center',
    lineHeight: 20,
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
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: 8,
  },
  bold: {
    fontWeight: '700',
  },
});