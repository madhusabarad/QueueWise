export interface Hospital {
  id: string;
  name: string;
  city: string;
  address: string;
  rating: number;
  distanceKm: number;
  specialties: string[];
  accent: string;
}

export interface Doctor {
  id: string;
  hospitalId: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  fee: number;
  avatarColor: string;
  slots: string[];
}

export type AppointmentStatus = 'upcoming' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  doctorId: string;
  hospitalId: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  tokenNumber: number;
  bookedAt: number;
  initialAhead: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  createdAt: number;
  read: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
}

export interface QueueSnapshot {
  peopleAhead: number;
  estWaitMinutes: number;
  status: 'waiting' | 'almost' | 'called';
}
