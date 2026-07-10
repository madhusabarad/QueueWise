import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';

export function EmptyState({
  icon,
  title,
  message,
}: {
  icon: React.ComponentProps<typeof Feather>['name'];
  title: string;
  message: string;
}) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <View
        style={[styles.iconWrap, { backgroundColor: colors.secondary }]}
      >
        <Feather name={icon} size={26} color={colors.primary} />
      </View>
      <Text style={[styles.title, { color: colors.foreground }]}>
        {title}
      </Text>
      <Text style={[styles.message, { color: colors.mutedForeground }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 32,
    gap: 10,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  message: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
