import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appointment, NotificationItem, QueueSnapshot, UserProfile } from '@/types';

const PROFILE_KEY = 'queuewise.profile';
const APPTS_KEY = 'queuewise.appointments';
const NOTIFS_KEY = 'queuewise.notifications';

function genId() {
  return Date.now().toString() + Math.random().toString(36).slice(2, 9);
}

interface AppDataContextValue {
  loading: boolean;
  profile: UserProfile | null;
  appointments: Appointment[];
  notifications: NotificationItem[];
  unreadCount: number;
  signIn: (profile: UserProfile) => Promise<void>;
  signOut: () => Promise<void>;
  bookAppointment: (params: {
    doctorId: string;
    hospitalId: string;
    date: string;
    time: string;
  }) => Promise<Appointment>;
  cancelAppointment: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  getQueueSnapshot: (appointment: Appointment) => QueueSnapshot;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(
  undefined,
);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [rawProfile, rawAppts, rawNotifs] = await Promise.all([
          AsyncStorage.getItem(PROFILE_KEY),
          AsyncStorage.getItem(APPTS_KEY),
          AsyncStorage.getItem(NOTIFS_KEY),
        ]);
        if (rawProfile) setProfile(JSON.parse(rawProfile));
        if (rawAppts) setAppointments(JSON.parse(rawAppts));
        if (rawNotifs) setNotifications(JSON.parse(rawNotifs));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signIn = useCallback(async (next: UserProfile) => {
    setProfile(next);
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(next));
  }, []);

  const signOut = useCallback(async () => {
    // Full session reset: this is a single-account-per-device app, so
    // signing out clears all locally persisted medical data too --
    // otherwise the next person to sign in on this device would see the
    // previous patient's appointments, tokens, and notifications.
    setProfile(null);
    setAppointments([]);
    setNotifications([]);
    await Promise.all([
      AsyncStorage.removeItem(PROFILE_KEY),
      AsyncStorage.removeItem(APPTS_KEY),
      AsyncStorage.removeItem(NOTIFS_KEY),
    ]);
  }, []);

  const bookAppointment = useCallback<AppDataContextValue['bookAppointment']>(
    async ({ doctorId, hospitalId, date, time }) => {
      let created!: Appointment;
      setAppointments((current) => {
        const tokenNumber =
          current.filter((a) => a.status !== 'cancelled').length + 101;
        created = {
          id: genId(),
          doctorId,
          hospitalId,
          date,
          time,
          status: 'upcoming',
          tokenNumber,
          bookedAt: Date.now(),
          initialAhead: 3 + Math.floor(Math.random() * 5),
        };
        const next = [created, ...current];
        AsyncStorage.setItem(APPTS_KEY, JSON.stringify(next));
        return next;
      });
      setNotifications((current) => {
        const next = [
          {
            id: genId(),
            title: 'Appointment confirmed',
            body: `Your token #${created.tokenNumber} is confirmed for ${time}.`,
            createdAt: Date.now(),
            read: false,
          },
          ...current,
        ];
        AsyncStorage.setItem(NOTIFS_KEY, JSON.stringify(next));
        return next;
      });
      return created;
    },
    [],
  );

  const cancelAppointment = useCallback(async (id: string) => {
    setAppointments((current) => {
      const next = current.map((a) =>
        a.id === id ? { ...a, status: 'cancelled' as const } : a,
      );
      AsyncStorage.setItem(APPTS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    setNotifications((current) => {
      const next = current.map((n) => ({ ...n, read: true }));
      AsyncStorage.setItem(NOTIFS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const getQueueSnapshot = useCallback(
    (appointment: Appointment): QueueSnapshot => {
      const elapsedMinutes = (Date.now() - appointment.bookedAt) / 60000;
      const peopleAhead = Math.max(
        0,
        appointment.initialAhead - Math.floor(elapsedMinutes / 1.5),
      );
      const estWaitMinutes = peopleAhead * 4;
      const status =
        peopleAhead === 0 ? 'called' : peopleAhead <= 1 ? 'almost' : 'waiting';
      return { peopleAhead, estWaitMinutes, status };
    },
    [],
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = useMemo<AppDataContextValue>(
    () => ({
      loading,
      profile,
      appointments,
      notifications,
      unreadCount,
      signIn,
      signOut,
      bookAppointment,
      cancelAppointment,
      markAllNotificationsRead,
      getQueueSnapshot,
    }),
    [
      loading,
      profile,
      appointments,
      notifications,
      unreadCount,
      signIn,
      signOut,
      bookAppointment,
      cancelAppointment,
      markAllNotificationsRead,
      getQueueSnapshot,
    ],
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
