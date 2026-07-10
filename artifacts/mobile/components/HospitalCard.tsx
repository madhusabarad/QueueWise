import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { Hospital } from '@/types';

export function HospitalCard({
  hospital,
  onPress,
}: {
  hospital: Hospital;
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
          transform: [{ scale: pressed ? 0.99 : 1 }],
        },
      ]}
      testID={`hospital-card-${hospital.id}`}
    >
      <View
        style={[styles.badge, { backgroundColor: `${hospital.accent}1A` }]}
      >
        <Feather name="activity" size={18} color={hospital.accent} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]}>
          {hospital.name}
        </Text>
        <Text style={[styles.address, { color: colors.mutedForeground }]}>
          {hospital.address} · {hospital.distanceKm.toFixed(1)} km
        </Text>
        <View style={styles.tagsRow}>
          {hospital.specialties.slice(0, 3).map((s) => (
            <View
              key={s}
              style={[styles.tag, { backgroundColor: colors.secondary }]}
            >
              <Text style={[styles.tagText, { color: colors.secondaryForeground }]}>
                {s}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.ratingWrap}>
        <Feather name="star" size={13} color={colors.accent} />
        <Text style={[styles.ratingText, { color: colors.foreground }]}>
          {hospital.rating.toFixed(1)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    gap: 12,
    alignItems: 'flex-start',
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
  address: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12.5,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tagText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
  },
  ratingWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    position: 'absolute',
    top: 14,
    right: 14,
  },
  ratingText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
});
