import React from 'react';
import { Alert, FlatList, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useAppData } from '@/context/AppDataContext';
import { DOCTORS, HOSPITALS } from '@/constants/mockData';
import { AppointmentCard } from '@/components/AppointmentCard';
import { EmptyState } from '@/components/EmptyState';

export default function AppointmentsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { appointments, cancelAppointment } = useAppData();

  const sorted = [...appointments].sort((a, b) => b.bookedAt - a.bookedAt);

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 110 },
      ]}
      data={sorted}
      keyExtractor={(a) => a.id}
      ListHeaderComponent={
        <Text style={[styles.title, { color: colors.foreground }]}>
          Appointments
        </Text>
      }
      renderItem={({ item }) => (
        <AppointmentCard
          appointment={item}
          doctor={DOCTORS.find((d) => d.id === item.doctorId)}
          hospital={HOSPITALS.find((h) => h.id === item.hospitalId)}
          onPress={() => router.push(`/doctor/${item.doctorId}`)}
          onCancel={
            item.status === 'upcoming'
              ? () =>
                  Alert.alert(
                    'Cancel appointment',
                    `Cancel token #${item.tokenNumber}?`,
                    [
                      { text: 'Keep it', style: 'cancel' },
                      {
                        text: 'Cancel appointment',
                        style: 'destructive',
                        onPress: () => cancelAppointment(item.id),
                      },
                    ],
                  )
              : undefined
          }
        />
      )}
      ListEmptyComponent={
        <EmptyState
          icon="calendar"
          title="No appointments yet"
          message="Book your first appointment from the home tab."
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
});
