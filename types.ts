
export enum OrderStatus {
  RECEIVED = 'Recibido',
  WASHING = 'En Lavado',
  DRYING = 'En Secado',
  IRONING = 'Planchado',
  QUALITY_CHECK = 'Control de Calidad',
  READY = 'Listo',
  DELIVERED = 'Entregado',
  CANCELLED = 'Cancelado'
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  isFrequent: boolean;
  hasDebt: boolean;
  balance: number;
}

export interface OrderItem {
  id: string;
  type: string;
  quantity: number;
  color: string;
  details: string;
  condition: 'Normal' | 'Stained' | 'Worn' | 'Torn';
  price: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  status: OrderStatus;
  totalAmount: number;
  paidAmount: number;
  priority: 'normal' | 'express' | 'super-express';
  createdAt: string;
  deliveryDate: string;
  items: OrderItem[];
}

export interface StatCardData {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number;
  icon: string;
  color: string;
}
