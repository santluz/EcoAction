
import { Service, Promotion, User, UserRole, Appointment, AppointmentStatus } from '../types';

export const MOCK_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Lavagem Ecológica',
    description: 'Limpeza externa completa utilizando apenas 300ml de água e produtos biodegradáveis.',
    price: 60.00,
    durationMinutes: 45,
    imageUrl: 'https://picsum.photos/seed/wash/400/300',
    category: 'Wash'
  },
  {
    id: 's2',
    name: 'Higienização Interna',
    description: 'Limpeza profunda de estofados e painéis com tecnologia sustentável.',
    price: 150.00,
    durationMinutes: 120,
    imageUrl: 'https://picsum.photos/seed/internal/400/300',
    category: 'Internal'
  },
  {
    id: 's3',
    name: 'Polimento Automotivo',
    description: 'Recuperação do brilho da pintura com cera ecológica de alta proteção.',
    price: 250.00,
    durationMinutes: 180,
    imageUrl: 'https://picsum.photos/seed/polish/400/300',
    category: 'Polishing'
  },
  {
    id: 's4',
    name: 'Limpeza de Motor a Seco',
    description: 'Remoção de sujidade do cofre do motor sem agressão a componentes eletrônicos.',
    price: 120.00,
    durationMinutes: 60,
    imageUrl: 'https://picsum.photos/seed/engine/400/300',
    category: 'Engine'
  }
];

export const MOCK_PROMOTIONS: Promotion[] = [
  {
    id: 'p1',
    title: 'Combo Verão Eco',
    description: 'Lavagem + Higienização com 20% de desconto.',
    validUntil: '2024-12-31',
    imageUrl: 'https://picsum.photos/seed/promo1/800/400'
  },
  {
    id: 'p2',
    title: 'Amigo do Planeta',
    description: 'Traga um novo cliente e ganhe uma lavagem ecológica.',
    validUntil: '2024-10-15',
    imageUrl: 'https://picsum.photos/seed/promo2/800/400'
  }
];

export const MOCK_USER_CLIENT: User = {
  id: 'u1',
  name: 'João Silva',
  email: 'cliente@email.com',
  phone: '(11) 98888-7777',
  role: UserRole.CLIENT,
  points: 450,
  vehicle: {
    plate: 'ABC-1234',
    model: 'Jeep Compass',
    year: '2022'
  }
};

export const MOCK_USER_ADMIN: User = {
  id: 'u2',
  name: 'Leonardo Admin',
  email: 'leo_admin@ecoaction.com',
  phone: '(11) 99999-9999',
  role: UserRole.ADMIN,
  points: 0
};

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    userId: 'u1',
    serviceId: 's1',
    date: '2024-05-20',
    time: '14:30',
    status: AppointmentStatus.COMPLETED,
    totalValue: 60.00
  },
  {
    id: 'a2',
    userId: 'u1',
    serviceId: 's3',
    date: '2024-06-15',
    time: '10:00',
    status: AppointmentStatus.SCHEDULED,
    totalValue: 250.00
  }
];
