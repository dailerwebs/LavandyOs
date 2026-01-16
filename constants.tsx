
import React from 'react';
import { 
  Shirt, 
  Wind, 
  Droplets, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Users, 
  Settings, 
  LayoutDashboard,
  Wallet,
  Package,
  AlertCircle
} from 'lucide-react';

export const COLORS = {
  primary: '#ff8c00', // Deep Orange
  secondary: '#10b981', // Emerald
  info: '#3b82f6', // Blue
  warning: '#f59e0b', // Amber
  danger: '#ef4444', // Red
  background: 'rgba(255, 255, 255, 0.15)',
};

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={22} /> },
  { id: 'orders', label: 'Órdenes', icon: <Shirt size={22} /> },
  { id: 'customers', label: 'Clientes', icon: <Users size={22} /> },
  { id: 'inventory', label: 'Inventario', icon: <Package size={22} /> },
  { id: 'payments', label: 'Pagos', icon: <Wallet size={22} /> },
  { id: 'settings', label: 'Configuración', icon: <Settings size={22} /> },
];

export const STATUS_COLORS: Record<string, string> = {
  'Recibido': 'bg-blue-100 text-blue-600',
  'En Lavado': 'bg-indigo-100 text-indigo-600',
  'En Secado': 'bg-cyan-100 text-cyan-600',
  'Planchado': 'bg-purple-100 text-purple-600',
  'Control de Calidad': 'bg-amber-100 text-amber-600',
  'Listo': 'bg-green-100 text-green-600',
  'Entregado': 'bg-gray-100 text-gray-600',
  'Cancelado': 'bg-red-100 text-red-600',
};

export const SAMPLE_ORDERS = [
  { id: 'ORD-1024', customerName: 'Lionel Messi', status: 'Listo', totalAmount: 75.00, priority: 'normal', date: 'Dec 12' },
  { id: 'ORD-1025', customerName: 'Antonela Roccuzzo', status: 'En Lavado', totalAmount: 120.00, priority: 'express', date: 'Dec 12' },
  { id: 'ORD-1026', customerName: 'Luis Suarez', status: 'Recibido', totalAmount: 45.50, priority: 'normal', date: 'Dec 11' },
  { id: 'ORD-1027', customerName: 'Sergio Busquets', status: 'Entregado', totalAmount: 89.90, priority: 'super-express', date: 'Dec 10' },
];
