
export enum UserRole {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT'
}

export enum AppointmentStatus {
  SCHEDULED = 'Agendado',
  IN_PROGRESS = 'Em Execução',
  COMPLETED = 'Concluído',
  CANCELLED = 'Cancelado'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  vehicle?: {
    plate: string;
    model: string;
    year: string;
  };
  points: number;
  avatar?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  imageUrl?: string;
  category: 'Wash' | 'Internal' | 'Polishing' | 'Engine';
}

export interface Package {
  id: string;
  name: string;
  services: string[]; // IDs
  totalPrice: number;
  discount: number;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  validUntil: string;
  imageUrl: string;
}

export interface Appointment {
  id: string;
  userId: string;
  serviceId: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  totalValue: number;
}

export interface GalleryImage {
  id: string;
  type: 'Before' | 'After';
  url: string;
  serviceId: string;
  timestamp: string;
}
