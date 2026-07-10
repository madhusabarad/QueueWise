import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { useAppData } from '@/context/AppDataContext';
import { DOCTORS, HOSPITALS } from '@/constants/mockData';
import { EmptyState } from '@/components/EmptyState';

function initials(name: string) {
  return name
    .replace('Dr. ', '')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

const NEXT_7_DAYS = Array.from({ length: 7 }).map((_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    key: d.toISOString().slice(0, 10),
    label: d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }),
  };
});

export default function DoctorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { bookAppointment } = useAppData();
  const doctor = DOCTORS.find((d) => d.id === id);
  const hospital = HOSPITALS.find((h) => h.id === doctor?.hospitalId);

  const [selectedDate, setSelectedDate] = useState(NEXT_7_DAYS[0].key);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState<number | null>(null);

  if (!doctor) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <EmptyState icon="alert-circle" title="Not found" message="This doctor is unavailable." />
      </View>
    );
  }

  const handleBook = async () => {
    if (!selectedSlot || booking) return;
    setBooking(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const appt = await bookAppointment({
      doctorId: doctor.id,
      hospitalId: doctor.hospitalId,
      date: selectedDate,
      time: selectedSlot,
    });
    setBooking(false);
    setBooked(appt.tokenNumber);
  };

  if (booked !== null) {
    return (
      <View style={[styles.confirmWrap, { backgroundColor: colors.background }]}>
        <View style={[styles.confirmIcon, { backgroundColor: colors.success }]}>
          <Feather name="check" size={30} color="#FFFFFF" />
        </View>
        <Text style={[styles.confirmTitle, { color: colors.foreground }]}>
          Appointment booked
        </Text>
        <Text style={[styles.confirmBody, { color: colors.mutedForeground }]}>
          Your digital token number is
        </Text>
        <Text style={[styles.confirmToken, { color: colors.primary }]}>
          #{booked}
        </Text>
        <Pressable
          onPress={() => router.replace('/(tabs)/queue')}
          testID="button-track-queue"
          style={[styles.confirmCta, { backgroundColor: colors.primary }]}
        >
          <Text style={[styles.confirmCtaText, { color: colors.primaryForeground }]}>
            Track live queue
          </Text>
        </Pressable>
        <Pressable onPress={() => router.replace('/(tabs)')} style={styles.confirmLink}>
          <Text style={[styles.confirmLinkText, { color: colors.mutedForeground }]}>
            Back to home
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Book appointment' }} />
      <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
        <View style={styles.profileRow}>
          <View style={[styles.avatar, { backgroundColor: doctor.avatarColor }]}>
            <Text style={styles.avatarText}>{initials(doctor.name)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: colors.foreground }]}>{doctor.name}</Text>
            <Text style={[styles.specialty, { color: colors.primary }]}>{doctor.specialty}</Text>
            <Text style={[styles.hospital, { color: colors.mutedForeground }]}>
              {hospital?.name}
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>
              {doctor.experienceYears}
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Years exp.</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>
              {doctor.rating.toFixed(1)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Rating</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.statValue, { color: colors.foreground }]}>${doctor.fee}</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Fee</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Select a date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.datesRow}>
          {NEXT_7_DAYS.map((d) => {
            const active = selectedDate === d.key;
            return (
              <Pressable
                key={d.key}
                onPress={() => setSelectedDate(d.key)}
                style={[
                  styles.dateChip,
                  {
                    backgroundColor: active ? colors.primary : colors.card,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dateChipText,
                    { color: active ? colors.primaryForeground : colors.foreground },
                  ]}
                >
                  {d.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Select a time</Text>
        <View style={styles.slotsGrid}>
          {doctor.slots.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <Pressable
                key={slot}
                onPress={() => setSelectedSlot(slot)}
                testID={`slot-${slot}`}
                style={[
                  styles.slotChip,
                  {
                    backgroundColor: active ? colors.primary : colors.card,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.slotText,
                    { color: active ? colors.primaryForeground : colors.foreground },
                  ]}
                >
                  {slot}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={handleBook}
          disabled={!selectedSlot || booking}
          testID="button-book"
          style={[
            styles.bookCta,
            {
              backgroundColor: selectedSlot ? colors.primary : colors.muted,
            },
          ]}
        >
          <Text
            style={[
              styles.bookCtaText,
              { color: selectedSlot ? colors.primaryForeground : colors.mutedForeground },
            ]}
          >
            {booking ? 'Booking\u2026' : 'Confirm booking'}
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 60,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
  },
  name: {
    fontFamily: 'Inter_700Bold',
    fontSize: 19,
  },
  specialty: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13.5,
    marginTop: 2,
  },
  hospital: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 26,
  },
  statCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
  },
  statLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    marginBottom: 12,
  },
  datesRow: {
    gap: 10,
    paddingBottom: 24,
  },
  dateChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  dateChipText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 30,
  },
  slotChip: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  slotText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13.5,
  },
  bookCta: {
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookCtaText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  confirmWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  confirmIcon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  confirmTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 21,
    marginBottom: 6,
  },
  confirmBody: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    marginBottom: 8,
  },
  confirmToken: {
    fontFamily: 'Inter_700Bold',
    fontSize: 44,
    marginBottom: 32,
  },
  confirmCta: {
    height: 52,
    width: '100%',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  confirmCtaText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
  confirmLink: {
    padding: 6,
  },
  confirmLinkText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13.5,
  },
});
