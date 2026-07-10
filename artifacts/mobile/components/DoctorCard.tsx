import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { Doctor } from '@/types';

function initials(name: string) {
  return name
    .replace('Dr. ', '')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function DoctorCard({
  doctor,
  onPress,
}: {
  doctor: Doctor;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
      testID={`doctor-card-${doctor.id}`}
    >
      <View style={[styles.avatar, { backgroundColor: doctor.avatarColor }]}>
        <Text style={styles.avatarText}>{initials(doctor.name)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]}>
          {doctor.name}
        </Text>
        <Text style={[styles.specialty, { color: colors.primary }]}>
          {doctor.specialty}
        </Text>
        <Text style={[styles.meta, { color: colors.mutedForeground }]}>
          {doctor.experienceYears} yrs experience · ${doctor.fee} fee
        </Text>
      </View>
      <View style={styles.right}>
        <View style={styles.ratingWrap}>
          <Feather name="star" size={12} color={colors.accent} />
          <Text style={[styles.ratingText, { color: colors.foreground }]}>
            {doctor.rating.toFixed(1)}
          </Text>
        </View>
        <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
  specialty: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12.5,
  },
  meta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11.5,
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  ratingWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
});
