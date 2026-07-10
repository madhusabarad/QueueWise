import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useAppData } from '@/context/AppDataContext';
import { DOCTORS, HOSPITALS } from '@/constants/mockData';
import { QueueTokenCard } from '@/components/QueueTokenCard';
import { EmptyState } from '@/components/EmptyState';

export default function QueueScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { appointments, getQueueSnapshot } = useAppData();
  const [, forceTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => forceTick((n) => n + 1), 5000);
    return () => clearInterval(id);
  }, []);

  const active = appointments.filter((a) => a.status === 'upcoming');

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 110 },
      ]}
      data={active}
      keyExtractor={(a) => a.id}
      ListHeaderComponent={
        <Text style={[styles.title, { color: colors.foreground }]}>
          Live queue
        </Text>
      }
      renderItem={({ item }) => (
        <View style={styles.cardWrap}>
          <QueueTokenCard
            tokenNumber={item.tokenNumber}
            doctor={DOCTORS.find((d) => d.id === item.doctorId)}
            hospital={HOSPITALS.find((h) => h.id === item.hospitalId)}
            snapshot={getQueueSnapshot(item)}
          />
        </View>
      )}
      ListEmptyComponent={
        <EmptyState
          icon="clock"
          title="No active tokens"
          message="Book an appointment to get a live digital queue token."
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    marginBottom: 18,
  },
  cardWrap: {
    marginBottom: 16,
  },
});
