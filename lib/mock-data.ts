// Mock data for the Pet Shop Management System

export interface Pet {
  id: string
  name: string
  tutor: string
  tutorPhone: string
  breed: string
  service: string
  status: PetStatus
  scheduledTime: string
  notes?: string
  avatar?: string
}

export type PetStatus = 
  | "waiting"
  | "collected"
  | "bathing"
  | "grooming"
  | "finished"
  | "delivery"

export const statusLabels: Record<PetStatus, string> = {
  waiting: "Aguardando coleta",
  collected: "Coletado",
  bathing: "Em banho",
  grooming: "Em tosa",
  finished: "Finalizado",
  delivery: "Saiu para entrega",
}

export const statusColors: Record<PetStatus, string> = {
  waiting: "bg-warning/10 text-warning border-warning/20",
  collected: "bg-info/10 text-info border-info/20",
  bathing: "bg-primary/10 text-primary border-primary/20",
  grooming: "bg-accent text-accent-foreground border-accent",
  finished: "bg-success/10 text-success border-success/20",
  delivery: "bg-secondary text-secondary-foreground border-secondary",
}

export const mockPets: Pet[] = [
  {
    id: "1",
    name: "Thor",
    tutor: "Carlos Silva",
    tutorPhone: "(11) 99999-1234",
    breed: "Golden Retriever",
    service: "Banho + Tosa",
    status: "bathing",
    scheduledTime: "09:00",
    notes: "Alergia na orelha - usar produto hipoalergênico",
  },
  {
    id: "2",
    name: "Luna",
    tutor: "Ana Beatriz",
    tutorPhone: "(11) 98888-5678",
    breed: "Poodle",
    service: "Banho + Tosa higiênica",
    status: "grooming",
    scheduledTime: "09:30",
    notes: "Prefere secador no frio",
  },
  {
    id: "3",
    name: "Max",
    tutor: "Roberto Nunes",
    tutorPhone: "(11) 97777-9012",
    breed: "Bulldog Francês",
    service: "Banho",
    status: "waiting",
    scheduledTime: "10:00",
  },
  {
    id: "4",
    name: "Bella",
    tutor: "Fernanda Costa",
    tutorPhone: "(11) 96666-3456",
    breed: "Shih Tzu",
    service: "Tosa completa",
    status: "collected",
    scheduledTime: "10:30",
    notes: "Tosa na tesoura - tutor pediu curto",
  },
  {
    id: "5",
    name: "Rex",
    tutor: "Marcos Oliveira",
    tutorPhone: "(11) 95555-7890",
    breed: "Pastor Alemão",
    service: "Banho + Hidratação",
    status: "finished",
    scheduledTime: "08:00",
  },
  {
    id: "6",
    name: "Mel",
    tutor: "Juliana Santos",
    tutorPhone: "(11) 94444-2345",
    breed: "Yorkshire",
    service: "Banho + Tosa bebê",
    status: "delivery",
    scheduledTime: "08:30",
    notes: "Entregar até 12h",
  },
  {
    id: "7",
    name: "Bob",
    tutor: "Ricardo Lima",
    tutorPhone: "(11) 93333-6789",
    breed: "Labrador",
    service: "Banho",
    status: "waiting",
    scheduledTime: "11:00",
  },
  {
    id: "8",
    name: "Princesa",
    tutor: "Maria Clara",
    tutorPhone: "(11) 92222-1234",
    breed: "Maltês",
    service: "Spa completo",
    status: "bathing",
    scheduledTime: "09:00",
    notes: "VIP - Cliente premium",
  },
]

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  pets: string[]
  lastVisit: string
  totalVisits: number
  status: "active" | "inactive"
}

export const mockClients: Client[] = [
  {
    id: "1",
    name: "Carlos Silva",
    email: "carlos@email.com",
    phone: "(11) 99999-1234",
    pets: ["Thor"],
    lastVisit: "2024-01-15",
    totalVisits: 12,
    status: "active",
  },
  {
    id: "2",
    name: "Ana Beatriz",
    email: "ana@email.com",
    phone: "(11) 98888-5678",
    pets: ["Luna", "Mimi"],
    lastVisit: "2024-01-14",
    totalVisits: 8,
    status: "active",
  },
  {
    id: "3",
    name: "Roberto Nunes",
    email: "roberto@email.com",
    phone: "(11) 97777-9012",
    pets: ["Max"],
    lastVisit: "2024-01-10",
    totalVisits: 5,
    status: "active",
  },
  {
    id: "4",
    name: "Fernanda Costa",
    email: "fernanda@email.com",
    phone: "(11) 96666-3456",
    pets: ["Bella"],
    lastVisit: "2023-12-20",
    totalVisits: 3,
    status: "inactive",
  },
  {
    id: "5",
    name: "Marcos Oliveira",
    email: "marcos@email.com",
    phone: "(11) 95555-7890",
    pets: ["Rex", "Nina"],
    lastVisit: "2024-01-15",
    totalVisits: 20,
    status: "active",
  },
]

export interface Appointment {
  id: string
  petName: string
  tutor: string
  service: string
  employee: string
  date: string
  time: string
  status: "scheduled" | "confirmed" | "in-progress" | "completed" | "cancelled"
}

export const mockAppointments: Appointment[] = [
  {
    id: "1",
    petName: "Thor",
    tutor: "Carlos Silva",
    service: "Banho + Tosa",
    employee: "Maria",
    date: "2024-01-15",
    time: "09:00",
    status: "in-progress",
  },
  {
    id: "2",
    petName: "Luna",
    tutor: "Ana Beatriz",
    service: "Banho + Tosa higiênica",
    employee: "João",
    date: "2024-01-15",
    time: "09:30",
    status: "in-progress",
  },
  {
    id: "3",
    petName: "Max",
    tutor: "Roberto Nunes",
    service: "Banho",
    employee: "Maria",
    date: "2024-01-15",
    time: "10:00",
    status: "scheduled",
  },
  {
    id: "4",
    petName: "Bella",
    tutor: "Fernanda Costa",
    service: "Tosa completa",
    employee: "João",
    date: "2024-01-15",
    time: "10:30",
    status: "confirmed",
  },
  {
    id: "5",
    petName: "Rex",
    tutor: "Marcos Oliveira",
    service: "Banho + Hidratação",
    employee: "Ana",
    date: "2024-01-15",
    time: "08:00",
    status: "completed",
  },
  {
    id: "6",
    petName: "Princesa",
    tutor: "Maria Clara",
    service: "Spa completo",
    employee: "Maria",
    date: "2024-01-16",
    time: "09:00",
    status: "scheduled",
  },
  {
    id: "7",
    petName: "Bob",
    tutor: "Ricardo Lima",
    service: "Banho",
    employee: "João",
    date: "2024-01-16",
    time: "10:00",
    status: "scheduled",
  },
]

export interface DashboardStats {
  petsInService: number
  petsFinishedToday: number
  bathsInProgress: number
  groomingInProgress: number
  pendingDeliveries: number
  employeesOnline: number
}

export const mockDashboardStats: DashboardStats = {
  petsInService: 6,
  petsFinishedToday: 4,
  bathsInProgress: 2,
  groomingInProgress: 1,
  pendingDeliveries: 2,
  employeesOnline: 3,
}

export interface Activity {
  id: string
  type: "status_change" | "new_appointment" | "delivery" | "note"
  message: string
  timestamp: string
  petName?: string
}

export const mockActivities: Activity[] = [
  {
    id: "1",
    type: "status_change",
    message: "Thor iniciou o banho",
    timestamp: "há 5 min",
    petName: "Thor",
  },
  {
    id: "2",
    type: "status_change",
    message: "Luna finalizou o banho, iniciando tosa",
    timestamp: "há 12 min",
    petName: "Luna",
  },
  {
    id: "3",
    type: "delivery",
    message: "Mel saiu para entrega",
    timestamp: "há 20 min",
    petName: "Mel",
  },
  {
    id: "4",
    type: "new_appointment",
    message: "Novo agendamento: Bob - Banho às 11h",
    timestamp: "há 30 min",
    petName: "Bob",
  },
  {
    id: "5",
    type: "note",
    message: "Observação adicionada para Princesa: VIP",
    timestamp: "há 45 min",
    petName: "Princesa",
  },
]

export interface Employee {
  id: string
  name: string
  role: string
  avatar?: string
  status: "online" | "busy" | "offline"
  petsToday: number
}

export const mockEmployees: Employee[] = [
  {
    id: "1",
    name: "Maria Santos",
    role: "Tosadora",
    status: "busy",
    petsToday: 4,
  },
  {
    id: "2",
    name: "João Pedro",
    role: "Banhista",
    status: "online",
    petsToday: 5,
  },
  {
    id: "3",
    name: "Ana Costa",
    role: "Banhista",
    status: "online",
    petsToday: 3,
  },
]
