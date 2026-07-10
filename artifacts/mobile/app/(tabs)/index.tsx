import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
// Auth redirect is enforced globally in app/_layout.tsx
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useAppData } from '@/context/AppDataContext';
import { HOSPITALS, SPECIALTIES } from '@/constants/mockData';
import { SearchBar } from '@/components/SearchBar';
import { HospitalCard } from '@/components/HospitalCard';
import { HospitalCardSkeleton } from '@/components/Skeleton';
import { EmptyState } from '@/components/EmptyState';

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { loading, profile, unreadCount, appointments } = useAppData();
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 350);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return HOSPITALS.filter((h) => {
      const matchesQuery =
        query.trim().length === 0 ||
        h.name.toLowerCase().includes(query.toLowerCase()) ||
        h.specialties.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      const matchesSpecialty = !specialty || h.specialties.includes(specialty);
      return matchesQuery && matchesSpecialty;
    });
  }, [query, specialty]);

  const activeCount = appointments.filter((a) => a.status === 'upcoming').length;

  if (loading || !profile) {
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 110 },
      ]}
      data={ready ? filtered : []}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View>
              <Text style={[styles.greeting, { color: colors.mutedForeground }]}>
                Hello, {profile.name.split(' ')[0]}
              </Text>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Find care nearby
              </Text>
            </View>
            <Pressable
              onPress={() => router.push('/notifications')}
              testID="button-notifications"
              style={[styles.bell, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Feather name="bell" size={19} color={colors.foreground} />
              {unreadCount > 0 ? (
                <View style={[styles.dot, { backgroundColor: colors.destructive }]} />
              ) : null}
            </Pressable>
          </View>

          {activeCount > 0 ? (
            <Pressable
              onPress={() => router.push('/(tabs)/queue')}
              style={[styles.activeBanner, { backgroundColor: colors.primary }]}
              testID="banner-active-queue"
            >
              <Feather name="clock" size={16} color={colors.primaryForeground} />
              <Text style={[styles.activeBannerText, { color: colors.primaryForeground }]}>
                You have {activeCount} active queue token{activeCount > 1 ? 's' : ''} {'\u2014'} tap to track
              </Text>
              <Feather name="chevron-right" size={16} color={colors.primaryForeground} />
            </Pressable>
          ) : null}

          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search hospitals or specialties"
          />

          <FlatList
            data={SPECIALTIES}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(s) => s}
            style={styles.chipsList}
            contentContainerStyle={{ gap: 8 }}
            renderItem={({ item }) => {
              const active = specialty === item;
              return (
                <Pressable
                  onPress={() => setSpecialty(active ? null : item)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.card,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? colors.primaryForeground : colors.foreground },
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            }}
          />

          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Hospitals & clinics
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <HospitalCard
          hospital={item}
          onPress={() => router.push(`/hospital/${item.id}`)}
        />
      )}
      ListEmptyComponent={
        !ready ? (
          <View>
            <HospitalCardSkeleton />
            <HospitalCardSkeleton />
            <HospitalCardSkeleton />
          </View>
        ) : (
          <EmptyState
            icon="search"
            title="No matches"
            message="Try a different search term or specialty filter."
          />
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
  },
  header: {
    gap: 16,
    marginBottom: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    marginBottom: 2,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
  },
  bell: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
    padding: 14,
  },
  activeBannerText: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
  },
  chipsList: {
    flexGrow: 0,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
  },
  chipText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12.5,
  },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    marginTop: 6,
  },
});
