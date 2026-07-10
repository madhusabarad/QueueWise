import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { Appointment, Doctor, Hospital } from '@/types';

const STATUS_LABEL: Record<Appointment['status'], string> = {
  upcoming: 'Upcoming',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export function AppointmentCard({
  appointment,
  doctor,
  hospital,
  onPress,
  onCancel,
}: {
  appointment: Appointment;
  doctor?: Doctor;
  hospital?: Hospital;
  onPress?: () => void;
  onCancel?: () => void;
}) {
  const colors = useColors();
  const statusColor =
    appointment.status === 'upcoming'
      ? colors.primary
      : appointment.status === 'completed'
        ? colors.success
        : colors.destructive;

  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={styles.headerRow}>
        <View style={[styles.tokenPill, { backgroundColor: colors.secondary }]}>
          <Text style={[styles.tokenText, { color: colors.secondaryForeground }]}>
            Token #{appointment.tokenNumber}
          </Text>
        </View>
        <View style={[styles.statusPill, { backgroundColor: `${statusColor}1A` }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>
            {STATUS_LABEL[appointment.status]}
          </Text>
        </View>
      </View>
      <Text style={[styles.doctorName, { color: colors.foreground }]}>
        {doctor?.name ?? 'Doctor'}
      </Text>
      <Text style={[styles.meta, { color: colors.mutedForeground }]}>
        {hospital?.name ?? 'Hospital'}
      </Text>
      <View style={styles.footerRow}>
        <View style={styles.footerItem}>
          <Feather name="calendar" size={13} color={colors.mutedForeground} />
          <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
            {appointment.date}
          </Text>
        </View>
        <View style={styles.footerItem}>
          <Feather name="clock" size={13} color={colors.mutedForeground} />
          <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
            {appointment.time}
          </Text>
        </View>
        {appointment.status === 'upcoming' && onCancel ? (
          <Pressable onPress={onCancel} hitSlop={8} style={styles.cancelBtn}>
            <Text style={[styles.cancelText, { color: colors.destructive }]}>
              Cancel
            </Text>
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  tokenPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  tokenText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
  },
  doctorName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  meta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 6,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  footerText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
  },
  cancelBtn: {
    marginLeft: 'auto',
  },
  cancelText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
});
