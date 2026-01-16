
import React, { useState } from 'react';
import { Search, UserPlus, Phone, Mail, MoreVertical, X, Star, MapPin, History, ChevronRight, User } from 'lucide-react';

interface CustomersProps {
  customers: any[];
  onAddCustomer: (customer: any) => void;
}

const Customers: React.FC<CustomersProps> = ({ customers, onAddCustomer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCustomer({
      id: `${customers.length + 100}`,
      name: newCustomer.name,
      email: newCustomer.email || 'sin@email.com',
      phone: newCustomer.phone,
      balance: 0.00,
      orders: 0,
      frequent: false
    });
    setNewCustomer({ name: '', phone: '', email: '' });
    setShowModal(false);
  };

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden pr-4 pb-20">
      {/* Header CRM Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        <div className="relative glass rounded-[2.5rem] flex items-center px-8 py-5 w-full max-w-2xl border border-white/10 shadow-2xl group transition-all focus-within:ring-2 ring-orange-500/20">
          <Search size={22} className="text-white/20 mr-4 group-focus-within:text-orange-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar por nombre, teléfono o identificación..." 
            className="bg-transparent border-none outline-none text-white text-lg font-bold w-full placeholder:text-white/10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-orange-500 text-white hover:bg-orange-600 px-10 py-5 rounded-[2rem] flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.25em] shadow-2xl shadow-orange-500/40 transition-all active:scale-95 shrink-0 group"
        >
          <UserPlus size={22} className="group-hover:rotate-6 transition-transform" />
          NUEVO CLIENTE
        </button>
      </div>

      {/* Customers List Grid */}
      <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 content-start pb-10 custom-scrollbar">
        {filtered.length > 0 ? filtered.map(customer => (
          <div 
            key={customer.id} 
            onClick={() => setSelectedCustomer(customer)}
            className="glass-card p-10 rounded-[3.5rem] flex flex-col gap-8 border border-white/20 hover:border-orange-500/50 hover:scale-[1.03] transition-all cursor-pointer group shadow-2xl bg-white/70 relative overflow-hidden"
          >
            <div className="flex justify-between items-start z-10">
              <div className="flex flex-col items-center w-full">
                <div className="w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white font-black text-4xl shadow-2xl shadow-orange-500/30 group-hover:rotate-3 transition-transform relative mb-6">
                  {customer.name.charAt(0)}
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    {customer.frequent ? <Star size={18} className="text-amber-500 fill-amber-500" /> : <User size={18} className="text-slate-300" />}
                  </div>
                </div>
                <h4 className="font-black text-slate-800 text-2xl tracking-tighter group-hover:text-orange-500 transition-colors text-center leading-none">
                  {customer.name}
                </h4>
                <div className="flex items-center gap-2 mt-2">
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">ID {customer.id.toString().padStart(4, '0')}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 bg-slate-50/50 p-6 rounded-[2rem] border border-slate-100/50 z-10">
              <div className="flex items-center gap-4 text-slate-600 text-[11px] font-black uppercase tracking-tight">
                <Phone size={16} className="text-orange-400 shrink-0" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-4 text-slate-600 text-[11px] font-black uppercase tracking-tight overflow-hidden">
                <Mail size={16} className="text-orange-400 shrink-0" />
                <span className="truncate">{customer.email}</span>
              </div>
            </div>

            <div className="pt-4 mt-auto flex items-center justify-between border-t border-slate-100/50 z-10">
              <div className="text-center">
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1.5 opacity-60">Historial</p>
                <p className="text-xl font-black text-slate-800 tracking-tighter">{customer.orders} <span className="text-[10px] text-slate-400 font-bold">ORD</span></p>
              </div>
              <div className="h-10 w-[1px] bg-slate-100"></div>
              <div className="text-center">
                <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1.5 opacity-60">Balance</p>
                <p className={`text-xl font-black tracking-tighter ${customer.balance < 0 ? 'text-red-500' : 'text-green-500'}`}>
                  ${Math.abs(customer.balance).toFixed(2)}
                </p>
              </div>
            </div>

            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl rounded-full -mr-10 -mt-10"></div>
          </div>
        )) : (
          <div className="col-span-full h-96 flex flex-col items-center justify-center text-white/20">
             <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <UserPlus size={48} className="opacity-20" />
             </div>
             <p className="text-2xl font-black italic tracking-tighter uppercase text-center">No hay coincidencias en tu cartera de clientes</p>
             <button onClick={() => setShowModal(true)} className="mt-6 text-orange-400 font-black uppercase tracking-widest text-xs hover:underline underline-offset-8">Añadir Nuevo Perfil</button>
          </div>
        )}
      </div>

      {/* CRM Customer Detail Modal (Professional View) */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 lg:p-10 bg-slate-950/95 backdrop-blur-xl">
           <div className="bg-white w-full max-w-6xl h-full max-h-[90vh] rounded-[4rem] shadow-[0_0_150px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col lg:flex-row animate-in slide-in-from-bottom-12 duration-700 border border-white/20">
              {/* Left Profile Sidebar */}
              <div className="lg:w-80 bg-slate-50 p-12 flex flex-col items-center text-center border-r border-slate-100 relative overflow-hidden">
                <div className="w-40 h-40 rounded-[3.5rem] bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white font-black text-6xl mb-8 shadow-2xl shadow-orange-500/30 relative z-10">
                  {selectedCustomer.name.charAt(0)}
                  {selectedCustomer.frequent && (
                    <div className="absolute -top-3 -right-3 bg-white p-3 rounded-2xl shadow-xl">
                       <Star size={24} className="text-amber-500 fill-amber-500" />
                    </div>
                  )}
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-2 tracking-tighter z-10 leading-none">{selectedCustomer.name}</h3>
                <p className="text-[10px] text-slate-400 font-black uppercase mb-10 tracking-[0.3em] z-10">Activo desde {new Date().getFullYear() - 1}</p>
                
                <div className="w-full space-y-6 z-10">
                  <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 text-left hover:scale-105 transition-transform">
                    <p className="text-[9px] text-slate-400 font-black uppercase mb-2 tracking-widest">Canal de Contacto</p>
                    <p className="text-sm font-black text-slate-700 flex items-center gap-3"><Phone size={14} className="text-orange-500" /> {selectedCustomer.phone}</p>
                  </div>
                  <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 text-left hover:scale-105 transition-transform">
                    <p className="text-[9px] text-slate-400 font-black uppercase mb-2 tracking-widest">Email Corporativo</p>
                    <p className="text-sm font-black text-slate-700 flex items-center gap-3"><Mail size={14} className="text-orange-500" /> {selectedCustomer.email}</p>
                  </div>
                </div>

                <div className="mt-auto pt-10 z-10">
                   <div className="w-20 h-1 bg-slate-200 rounded-full mx-auto"></div>
                </div>

                {/* Decorative background shape */}
                <div className="absolute top-0 left-0 w-full h-40 bg-orange-500/5 -skew-y-12 transform origin-top-left"></div>
              </div>
              
              {/* Right Content - CRM Dashboard */}
              <div className="flex-1 p-10 lg:p-16 flex flex-col relative bg-white overflow-hidden">
                <button onClick={() => setSelectedCustomer(null)} className="absolute right-10 top-10 p-4 hover:bg-slate-100 rounded-[2rem] transition-all hover:rotate-90">
                  <X size={32} className="text-slate-300" />
                </button>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                   <div className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100">
                     <p className="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.25em]">Ticket Promedio</p>
                     <p className="text-4xl font-black text-slate-800 tracking-tighter">$42.50</p>
                   </div>
                   <div className="bg-orange-50 p-8 rounded-[2.5rem] border border-orange-100">
                     <p className="text-[10px] text-orange-400 font-black uppercase mb-2 tracking-[0.25em]">Prenda Favorita</p>
                     <p className="text-4xl font-black text-orange-600 tracking-tighter">Camisas</p>
                   </div>
                   <div className={`p-8 rounded-[2.5rem] border ${selectedCustomer.balance < 0 ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
                     <p className={`text-[10px] font-black uppercase mb-2 tracking-[0.25em] ${selectedCustomer.balance < 0 ? 'text-red-400' : 'text-green-400'}`}>Estado Contable</p>
                     <p className={`text-4xl font-black tracking-tighter ${selectedCustomer.balance < 0 ? 'text-red-500' : 'text-green-500'}`}>
                       ${Math.abs(selectedCustomer.balance).toFixed(2)}
                     </p>
                   </div>
                </div>
                
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                   <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 rounded-xl text-slate-400"><History size={20} /></div>
                        <h4 className="font-black text-slate-800 text-xl tracking-tighter uppercase">Historial Operativo</h4>
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{selectedCustomer.orders} servicios registrados</span>
                   </div>
                   <div className="space-y-4 pr-2">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:bg-white hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer group">
                           <div className="flex items-center gap-5">
                              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-300 shadow-sm group-hover:text-orange-500 transition-colors">
                                <History size={24} />
                              </div>
                              <div>
                                <p className="text-base font-black text-slate-800 tracking-tight leading-none mb-1">Servicio de Lavandería Premium</p>
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Orden ORD-202{i} • Hace {i * 4} días</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-6">
                              <p className="font-black text-xl text-slate-800 tracking-tighter">$24.00</p>
                              <ChevronRight size={20} className="text-slate-300 group-hover:text-orange-500 transition-colors" />
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
                
                <div className="mt-12 flex gap-4">
                  <button className="flex-1 py-6 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.3em] rounded-[2rem] shadow-2xl hover:bg-orange-600 transition-all flex items-center justify-center gap-4 active:scale-95 group">
                    NUEVA ORDEN PARA {selectedCustomer.name.split(' ')[0]} <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                  <button className="px-8 py-6 bg-slate-100 text-slate-400 font-black rounded-[2rem] hover:bg-slate-200 transition-all">
                    Editar Perfil
                  </button>
                </div>
              </div>
           </div>
        </div>
      )}

      {/* New Customer Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="glass-card w-full max-w-xl p-12 lg:p-16 rounded-[4rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/30 animate-in fade-in zoom-in duration-500 bg-white">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-4xl font-black text-slate-800 tracking-tighter leading-none mb-2">Alta de Cliente</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Base de Datos CRM 2024</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-4 hover:bg-slate-100 rounded-[2rem] transition-all hover:rotate-90">
                <X size={32} className="text-slate-300" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-3">Nombre Completo</label>
                <input required className="w-full bg-slate-50 border-2 border-slate-50 outline-none py-5 px-8 rounded-3xl text-slate-800 font-black text-lg shadow-inner focus:border-orange-500/50 focus:bg-white transition-all" value={newCustomer.name} onChange={e => setNewCustomer({...newCustomer, name: e.target.value})} placeholder="Ej. Lionel Andrés Messi" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-3">Número de Teléfono</label>
                <input required type="tel" className="w-full bg-slate-50 border-2 border-slate-50 outline-none py-5 px-8 rounded-3xl text-slate-800 font-black text-lg shadow-inner focus:border-orange-500/50 focus:bg-white transition-all" value={newCustomer.phone} onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})} placeholder="+1 00-0000-00" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-3">Correo Electrónico</label>
                <input type="email" className="w-full bg-slate-50 border-2 border-slate-50 outline-none py-5 px-8 rounded-3xl text-slate-800 font-black text-lg shadow-inner focus:border-orange-500/50 focus:bg-white transition-all" value={newCustomer.email} onChange={e => setNewCustomer({...newCustomer, email: e.target.value})} placeholder="correo@ejemplo.com" />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-6 text-slate-400 font-black text-[10px] uppercase tracking-widest rounded-3xl hover:bg-slate-100 transition-all">Cancelar</button>
                <button type="submit" className="flex-[2] py-6 bg-slate-900 text-white font-black text-[11px] uppercase tracking-[0.35em] rounded-3xl shadow-2xl hover:bg-orange-500 transition-all flex items-center justify-center gap-4 active:scale-95 group">
                  REGISTRAR CLIENTE <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
