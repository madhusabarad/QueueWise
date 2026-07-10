import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useColors } from '@/hooks/useColors';
import { DOCTORS, HOSPITALS } from '@/constants/mockData';
import { DoctorCard } from '@/components/DoctorCard';
import { EmptyState } from '@/components/EmptyState';

export default function HospitalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const hospital = HOSPITALS.find((h) => h.id === id);
  const doctors = useMemo(
    () => DOCTORS.filter((d) => d.hospitalId === id),
    [id],
  );

  if (!hospital) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState icon="alert-circle" title="Not found" message="This hospital is unavailable." />
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: hospital.name }} />
      <FlatList
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.content}
        data={doctors}
        keyExtractor={(d) => d.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={[styles.heroIcon, { backgroundColor: `${hospital.accent}1A` }]}>
              <Feather name="activity" size={26} color={hospital.accent} />
            </View>
            <Text style={[styles.name, { color: colors.foreground }]}>
              {hospital.name}
            </Text>
            <Text style={[styles.address, { color: colors.mutedForeground }]}>
              {hospital.address}
            </Text>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Feather name="star" size={14} color={colors.accent} />
                <Text style={[styles.statText, { color: colors.foreground }]}>
                  {hospital.rating.toFixed(1)} rating
                </Text>
              </View>
              <View style={styles.statItem}>
                <Feather name="map-pin" size={14} color={colors.mutedForeground} />
                <Text style={[styles.statText, { color: colors.foreground }]}>
                  {hospital.distanceKm.toFixed(1)} km away
                </Text>
              </View>
            </View>

            <View style={styles.tagsRow}>
              {hospital.specialties.map((s) => (
                <View key={s} style={[styles.tag, { backgroundColor: colors.secondary }]}>
                  <Text style={[styles.tagText, { color: colors.secondaryForeground }]}>
                    {s}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Available doctors
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <DoctorCard doctor={item} onPress={() => router.push(`/doctor/${item.id}`)} />
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 60,
  },
  header: {
    marginBottom: 8,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  name: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    marginBottom: 4,
  },
  address: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13.5,
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 18,
    marginBottom: 14,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  tagText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
  },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    marginBottom: 4,
  },
});
