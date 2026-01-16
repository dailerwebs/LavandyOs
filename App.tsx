
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import Orders from './views/Orders';
import Customers from './views/Customers';
import Payments from './views/Payments';
import { SAMPLE_ORDERS as INITIAL_ORDERS } from './constants';
import { Shirt, Users, Wallet, Settings, LayoutDashboard, Package, FileText, UserCog, Tags, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState<any[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<any[]>([
    { id: '1', name: 'Lionel Messi', email: 'leo@intermiami.com', phone: '+1 10-1010-10', balance: 0, orders: 15, frequent: true },
    { id: '2', name: 'Antonela Roccuzzo', email: 'anto@fashion.com', phone: '+1 10-1010-11', balance: -120.00, orders: 8, frequent: true },
    { id: '3', name: 'Luis Suarez', email: 'luis@gremio.com', phone: '+1 10-1010-12', balance: 0, orders: 12, frequent: false },
    { id: '4', name: 'Sergio Busquets', email: 'sergio@midfield.com', phone: '+1 10-1010-13', balance: 25.00, orders: 5, frequent: false },
  ]);

  const handleAddOrder = (newOrder: any) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  const handleAddCustomer = (newCustomer: any) => {
    setCustomers(prev => [newCustomer, ...prev]);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard orders={orders} customers={customers} />;
      case 'orders':
        return <Orders orders={orders} onAddOrder={handleAddOrder} onUpdateStatus={handleUpdateOrderStatus} />;
      case 'customers':
        return <Customers customers={customers} onAddCustomer={handleAddCustomer} />;
      case 'payments':
        return <Payments orders={orders} />;
      case 'settings':
        return (
          <div className="h-full grid grid-cols-12 gap-6 p-4 overflow-y-auto pb-20">
            <div className="col-span-12 lg:col-span-4 glass-card rounded-[3rem] p-10 flex flex-col items-center text-center justify-center border border-white/20 shadow-2xl bg-white/40">
              <div className="w-24 h-24 bg-orange-500/10 text-orange-500 rounded-[2rem] flex items-center justify-center mb-8 shadow-inner ring-1 ring-orange-500/20">
                <Settings size={48} />
              </div>
              <h2 className="text-3xl font-black text-slate-800 mb-3 tracking-tighter">Configuración Maestro</h2>
              <p className="text-slate-500 text-sm font-bold leading-relaxed max-w-xs">
                Administra los pilares de tu negocio: desde el flujo de caja hasta los permisos de cada operador.
              </p>
            </div>
            
            <div className="col-span-12 lg:col-span-8 space-y-4">
               {[
                 { id: 'tickets', title: 'Diseño de Comprobantes', desc: 'Edita el formato de tus tickets térmicos y facturas PDF.', icon: <FileText size={24} />, color: 'bg-blue-500' },
                 { id: 'staff', title: 'Gestión de Operadores', desc: 'Crea accesos y define roles (Cajero, Lavador, Admin).', icon: <UserCog size={24} />, color: 'bg-indigo-500' },
                 { id: 'prices', title: 'Tarifario y Servicios', desc: 'Gestiona el catálogo de prendas y precios por servicio.', icon: <Tags size={24} />, color: 'bg-amber-500' },
                 { id: 'integrations', title: 'Conexión & Automatización', desc: 'Conecta con WhatsApp, Pasarelas de Pago y ERPs.', icon: <Zap size={24} />, color: 'bg-emerald-500' }
               ].map((item) => (
                 <div key={item.id} className="glass-card p-6 rounded-[2rem] flex items-center justify-between border border-white/20 hover:scale-[1.02] transition-all cursor-pointer group shadow-lg bg-white/60">
                   <div className="flex items-center gap-6">
                     <div className={`w-14 h-14 ${item.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform`}>
                       {item.icon}
                     </div>
                     <div>
                       <h4 className="text-lg font-black text-slate-800 tracking-tight">{item.title}</h4>
                       <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{item.desc}</p>
                     </div>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-orange-500 group-hover:text-white transition-all">
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        );
      default:
        return <div className="text-white p-10 font-bold italic">Cargando módulo...</div>;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
