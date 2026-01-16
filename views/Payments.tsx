
import React from 'react';
import { DollarSign, ArrowUpRight, ArrowDownLeft, Calendar, Download, Wallet, CreditCard, Banknote, RefreshCcw } from 'lucide-react';
import StatCard from '../components/StatCard';

interface PaymentsProps {
  orders: any[];
}

const Payments: React.FC<PaymentsProps> = ({ orders }) => {
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingRevenue = totalRevenue * 0.15; // Estimado para el demo
  const projected = totalRevenue * 1.08;

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-4 pb-20 scroll-smooth">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-4">
          <StatCard 
            label="Recaudación Mes" 
            value={`$${totalRevenue.toLocaleString()}`} 
            trend="+10.2%" 
            color="#10b981"
            icon={<DollarSign size={24} />}
          />
        </div>
        <div className="col-span-12 md:col-span-4">
          <StatCard 
            label="Pendiente de Cobro" 
            value={`$${pendingRevenue.toFixed(0)}`} 
            trend="-2.4%" 
            color="#ef4444"
            icon={<ArrowDownLeft size={24} />}
          />
        </div>
        <div className="col-span-12 md:col-span-4">
          <StatCard 
            label="Meta Proyectada" 
            value={`$${projected.toFixed(0)}`} 
            trend="+4.1%" 
            color="#3b82f6"
            icon={<ArrowUpRight size={24} />}
          />
        </div>
      </div>

      <div className="glass-card rounded-[3rem] p-8 lg:p-12 border border-white/20 shadow-2xl bg-white/60 flex-1 flex flex-col">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-6">
          <div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tighter leading-none mb-2">Transacciones</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Registro de ingresos 2024</p>
          </div>
          <div className="flex gap-3">
            <button className="glass-dark px-6 py-3 rounded-2xl flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-widest hover:bg-black/50 transition-all border border-white/5 shadow-xl">
              <Calendar size={14} />
              Diciembre
            </button>
            <button className="bg-slate-100 hover:bg-slate-200 px-6 py-3 rounded-2xl flex items-center gap-3 text-slate-800 text-[10px] font-black uppercase tracking-widest transition-all shadow-lg border border-slate-200">
              <Download size={14} />
              Exportar
            </button>
          </div>
        </div>

        <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
          {orders.map((order, i) => (
            <div key={order.id} className="flex items-center justify-between p-6 bg-white/40 rounded-[2rem] border border-white/50 hover:bg-white hover:shadow-2xl hover:scale-[1.01] transition-all group">
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl shadow-xl transition-all group-hover:rotate-12 ${i % 3 === 0 ? 'bg-green-100 text-green-500' : i % 3 === 1 ? 'bg-blue-100 text-blue-500' : 'bg-orange-100 text-orange-500'}`}>
                  {i % 3 === 0 ? <Banknote size={20} /> : i % 3 === 1 ? <CreditCard size={20} /> : <RefreshCcw size={20} />}
                </div>
                <div>
                  <h5 className="font-black text-slate-800 text-lg tracking-tight mb-1">{order.customerName}</h5>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{order.id}</span>
                    <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{i % 3 === 0 ? 'Efectivo' : i % 3 === 1 ? 'Tarjeta' : 'Transferencia'}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-2xl text-slate-800 tracking-tighter leading-none mb-1">${order.totalAmount.toFixed(2)}</p>
                <p className="text-[10px] text-green-500 font-black uppercase tracking-widest">Cobrado</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Payments;
