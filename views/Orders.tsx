
import React, { useState } from 'react';
import { Plus, Filter, MoreHorizontal, X, User, ShoppingBag, DollarSign, Calendar, Clock, ChevronRight } from 'lucide-react';
import { STATUS_COLORS } from '../constants';

interface OrdersProps {
  orders: any[];
  onAddOrder: (order: any) => void;
  onUpdateStatus: (id: string, status: string) => void;
}

const Orders: React.FC<OrdersProps> = ({ orders, onAddOrder, onUpdateStatus }) => {
  const [filter, setFilter] = useState('Todas');
  const [showModal, setShowModal] = useState(false);
  const [newOrder, setNewOrder] = useState({ customer: '', amount: '', priority: 'normal' });

  const states = ['Todas', 'Recibido', 'En Lavado', 'Listo', 'Entregado'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrder.customer || !newOrder.amount) return;

    onAddOrder({
      id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
      customerName: newOrder.customer,
      status: 'Recibido',
      totalAmount: parseFloat(newOrder.amount),
      priority: newOrder.priority,
      date: 'Hoy'
    });

    setNewOrder({ customer: '', amount: '', priority: 'normal' });
    setShowModal(false);
  };

  const filteredOrders = filter === 'Todas' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden pr-4 pb-20">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between bg-white/5 p-3 rounded-[2.5rem] border border-white/10 shadow-2xl gap-4">
        <div className="flex flex-wrap items-center gap-2 p-1">
          {states.map(s => (
            <button 
              key={s}
              onClick={() => setFilter(s)}
              className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === s ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/40 translate-y-[-2px]' : 'text-white/40 hover:text-white hover:bg-white/10'}`}
            >
              {s}
            </button>
          ))}
        </div>
        
        <div className="flex gap-3 px-2">
          <button className="glass px-6 py-3 rounded-2xl flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 group">
            <Filter size={14} className="group-hover:rotate-90 transition-transform" />
            Filtros
          </button>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-2xl flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-orange-500/40 transition-all active:scale-95 group"
          >
            <Plus size={18} className="group-hover:rotate-180 transition-transform duration-500" />
            CREAR ORDEN
          </button>
        </div>
      </div>

      {/* Grid of Orders */}
      <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 content-start pb-10 custom-scrollbar">
        {filteredOrders.length > 0 ? filteredOrders.map(order => (
          <div key={order.id} className="glass-card p-8 rounded-[3rem] flex flex-col gap-6 group cursor-pointer hover:border-orange-500/50 hover:scale-[1.02] transition-all border border-white/20 relative overflow-hidden shadow-xl bg-white/70">
            <div className="flex justify-between items-start z-10">
              <span className="text-[10px] font-black tracking-widest text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl uppercase border border-slate-100">{order.id}</span>
              <div className="flex gap-2">
                <button className="p-2 text-slate-300 hover:bg-orange-100 hover:text-orange-500 rounded-xl transition-all">
                  <MoreHorizontal size={20} />
                </button>
              </div>
            </div>
            
            <div className="z-10">
              <h4 className="font-black text-slate-800 text-xl leading-none mb-2 tracking-tighter group-hover:text-orange-500 transition-colors">{order.customerName}</h4>
              <div className="flex items-center gap-3 text-[9px] text-slate-400 font-black uppercase tracking-widest">
                <span className={`flex items-center gap-1 ${order.priority === 'normal' ? 'text-blue-500' : 'text-orange-500 animate-pulse'}`}>
                   {order.priority}
                </span>
                <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                <span className="flex items-center gap-1"><Clock size={10} /> {order.date}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-auto z-10">
              <div className="flex flex-col">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Monto Final</span>
                <span className="text-2xl font-black text-slate-800 tracking-tighter">${order.totalAmount.toFixed(2)}</span>
              </div>
              <span className={`px-4 py-2 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] shadow-lg ${STATUS_COLORS[order.status]}`}>
                {order.status}
              </span>
            </div>
            
            <div className="h-2.5 w-full bg-slate-50 rounded-full overflow-hidden mt-2 z-10 border border-slate-100">
              <div className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(249,115,22,0.4)]" style={{ width: order.status === 'Entregado' ? '100%' : order.status === 'Listo' ? '85%' : order.status === 'En Lavado' ? '45%' : '15%' }}></div>
            </div>

            {/* Subtle interactive hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        )) : (
          <div className="col-span-full h-96 flex flex-col items-center justify-center text-white/20">
             <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag size={48} className="opacity-20" />
             </div>
             <p className="text-2xl font-black italic tracking-tighter uppercase">Sin registros en "{filter}"</p>
             <p className="text-sm font-bold mt-2 opacity-40">Añade una nueva orden para comenzar</p>
          </div>
        )}
      </div>

      {/* Modal - Functional Order Entry */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="glass-card w-full max-w-xl p-10 lg:p-14 rounded-[4rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/30 animate-in fade-in zoom-in duration-500 bg-white">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-4xl font-black text-slate-800 tracking-tighter leading-none mb-2">Nueva Orden</h3>
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Registro de Servicio 2024</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-4 hover:bg-slate-100 rounded-[2rem] transition-all hover:rotate-90">
                <X size={32} className="text-slate-300" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-2">Nombre del Cliente</label>
                  <div className="relative group">
                    <User size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-500 transition-colors" />
                    <input 
                      required
                      type="text" 
                      placeholder="Ej. Lionel Messi"
                      className="w-full bg-slate-50 border-2 border-slate-50 outline-none py-5 pl-16 pr-6 rounded-3xl text-slate-800 font-black text-lg focus:border-orange-500/50 focus:bg-white shadow-inner transition-all"
                      value={newOrder.customer}
                      onChange={e => setNewOrder({...newOrder, customer: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-2">Importe del Servicio</label>
                  <div className="relative group">
                    <DollarSign size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-500 transition-colors" />
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      placeholder="0.00"
                      className="w-full bg-slate-50 border-2 border-slate-50 outline-none py-5 pl-16 pr-6 rounded-3xl text-slate-800 font-black text-lg focus:border-orange-500/50 focus:bg-white shadow-inner transition-all"
                      value={newOrder.amount}
                      onChange={e => setNewOrder({...newOrder, amount: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-2">Nivel de Prioridad</label>
                <div className="flex gap-4">
                  {['normal', 'express', 'super-express'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setNewOrder({...newOrder, priority: p})}
                      className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${newOrder.priority === p ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/40 ring-4 ring-orange-500/10' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-6 bg-slate-100 text-slate-400 font-black text-[10px] uppercase tracking-widest rounded-3xl hover:bg-slate-200 transition-all">Descartar</button>
                <button type="submit" className="flex-[2] py-6 bg-slate-900 text-white font-black text-[11px] uppercase tracking-[0.3em] rounded-3xl shadow-2xl hover:bg-orange-500 transition-all flex items-center justify-center gap-3 active:scale-95">
                  Confirmar Orden <ChevronRight size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
