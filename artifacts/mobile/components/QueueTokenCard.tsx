import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { Doctor, Hospital, QueueSnapshot } from '@/types';

export function QueueTokenCard({
  tokenNumber,
  doctor,
  hospital,
  snapshot,
}: {
  tokenNumber: number;
  doctor?: Doctor;
  hospital?: Hospital;
  snapshot: QueueSnapshot;
}) {
  const colors = useColors();
  const isCalled = snapshot.status === 'called';
  const isAlmost = snapshot.status === 'almost';
  const accent = isCalled
    ? colors.success
    : isAlmost
      ? colors.accent
      : colors.primary;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.glow, { backgroundColor: `${accent}14` }]} />
      <Text style={[styles.label, { color: colors.mutedForeground }]}>
        {hospital?.name ?? 'Your appointment'}
      </Text>
      <Text style={[styles.doctor, { color: colors.foreground }]}>
        {doctor?.name ?? 'Doctor'} · {doctor?.specialty}
      </Text>

      <View style={styles.tokenRow}>
        <View style={styles.tokenBlock}>
          <Text style={[styles.tokenLabel, { color: colors.mutedForeground }]}>
            YOUR TOKEN
          </Text>
          <Text style={[styles.tokenNumber, { color: colors.foreground }]}>
            #{tokenNumber}
          </Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.tokenBlock}>
          <Text style={[styles.tokenLabel, { color: colors.mutedForeground }]}>
            AHEAD OF YOU
          </Text>
          <Text style={[styles.tokenNumber, { color: colors.foreground }]}>
            {snapshot.peopleAhead}
          </Text>
        </View>
      </View>

      <View style={[styles.statusBanner, { backgroundColor: accent }]}>
        <Feather
          name={isCalled ? 'check-circle' : isAlmost ? 'bell' : 'clock'}
          size={16}
          color={isCalled || isAlmost ? '#3A2404' : '#FFFFFF'}
        />
        <Text
          style={[
            styles.statusText,
            { color: isCalled || isAlmost ? '#3A2404' : '#FFFFFF' },
          ]}
        >
          {isCalled
            ? 'It\u2019s your turn now'
            : isAlmost
              ? 'Almost there \u2014 stay nearby'
              : `Estimated wait ~${snapshot.estWaitMinutes} min`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  label: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    marginBottom: 4,
  },
  doctor: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    marginBottom: 18,
  },
  tokenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  tokenBlock: {
    flex: 1,
    alignItems: 'center',
  },
  tokenLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  tokenNumber: {
    fontFamily: 'Inter_700Bold',
    fontSize: 34,
  },
  divider: {
    width: 1,
    height: 44,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
  },
  statusText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13.5,
  },
});
