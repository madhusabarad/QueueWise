import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { useAppData } from '@/context/AppDataContext';

export default function AuthScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { signIn } = useAppData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = name.trim().length > 1 && email.trim().length > 3;

  const handleContinue = async () => {
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await signIn({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    router.replace('/');
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 48, paddingBottom: insets.bottom + 32 },
      ]}
      bottomOffset={40}
    >
      <View style={[styles.iconWrap, { backgroundColor: colors.primary }]}>
        <Feather name="activity" size={30} color={colors.primaryForeground} />
      </View>
      <Text style={[styles.title, { color: colors.foreground }]}>
        Welcome to QueueWise
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
        Skip the waiting room. Book appointments and track your live queue
        position from anywhere.
      </Text>

      <View style={styles.form}>
        <Field
          label="Full name"
          value={name}
          onChangeText={setName}
          placeholder="Jordan Blake"
          testID="input-name"
        />
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="jordan@example.com"
          keyboardType="email-address"
          testID="input-email"
        />
        <Field
          label="Phone (optional)"
          value={phone}
          onChangeText={setPhone}
          placeholder="+1 555 010 2200"
          keyboardType="phone-pad"
          testID="input-phone"
        />
      </View>

      <Pressable
        onPress={handleContinue}
        disabled={!canSubmit || submitting}
        testID="button-continue"
        style={({ pressed }) => [
          styles.cta,
          {
            backgroundColor: canSubmit ? colors.primary : colors.muted,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <Text
          style={[
            styles.ctaText,
            { color: canSubmit ? colors.primaryForeground : colors.mutedForeground },
          ]}
        >
          {submitting ? 'Setting up\u2026' : 'Continue'}
        </Text>
      </Pressable>
      <Text style={[styles.disclaimer, { color: colors.mutedForeground }]}>
        No password needed for this preview {'\u2014'} your profile stays on
        this device.
      </Text>
    </KeyboardAwareScrollViewCompat>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  testID,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  keyboardType?: 'email-address' | 'phone-pad';
  testID?: string;
}) {
  const colors = useColors();
  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.mutedForeground}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType ? 'none' : 'words'}
        testID={testID}
        style={[
          styles.input,
          {
            color: colors.foreground,
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 26,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14.5,
    lineHeight: 21,
    marginBottom: 32,
  },
  form: {
    gap: 16,
    marginBottom: 28,
  },
  field: {
    gap: 8,
  },
  fieldLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12.5,
  },
  input: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
  },
  cta: {
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  ctaText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  disclaimer: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
  },
});
