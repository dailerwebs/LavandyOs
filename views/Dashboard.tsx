
import React from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  AreaChart, Area
} from 'recharts';
import { Clock, Shirt, CheckCircle2, DollarSign, ArrowRight, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';
import StatCard from '../components/StatCard';
import { STATUS_COLORS } from '../constants';

interface DashboardProps {
  orders: any[];
  customers: any[];
}

const activityData = [
  { name: 'Lun', value: 30 },
  { name: 'Mar', value: 45 },
  { name: 'Mie', value: 35 },
  { name: 'Jue', value: 55 },
  { name: 'Vie', value: 40 },
  { name: 'Sab', value: 65 },
  { name: 'Dom', value: 50 },
];

const Dashboard: React.FC<DashboardProps> = ({ orders, customers }) => {
  const latestOrders = orders.slice(0, 5);
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const ordersReady = orders.filter(o => o.status === 'Listo').length;

  return (
    <div className="h-full grid grid-cols-12 gap-6 overflow-y-auto pr-4 pb-20 scroll-smooth">
      {/* Stat Cards - Grid */}
      <div className="col-span-12 md:col-span-6 lg:col-span-3">
        <StatCard 
          label="Ingreso Total" 
          value={`$${totalRevenue.toLocaleString()}`} 
          trend="+14.2%" 
          color="#f59e0b"
          icon={<DollarSign size={22} />}
        />
      </div>
      <div className="col-span-12 md:col-span-6 lg:col-span-3">
        <StatCard 
          label="Pedidos Activos" 
          value={orders.length} 
          trend="+4" 
          color="#3b82f6"
          icon={<Clock size={22} />}
        />
      </div>
      <div className="col-span-12 md:col-span-6 lg:col-span-3">
        <StatCard 
          label="Para Entrega" 
          value={ordersReady} 
          trend="Estable" 
          color="#10b981"
          icon={<CheckCircle2 size={22} />}
        />
      </div>
      <div className="col-span-12 md:col-span-6 lg:col-span-3">
        <StatCard 
          label="Clientes Registrados" 
          value={customers.length} 
          trend="+1" 
          color="#8b5cf6"
          icon={<Shirt size={22} />}
        />
      </div>

      {/* Activity Chart Area */}
      <div className="col-span-12 lg:col-span-8 glass-card rounded-[3rem] p-8 lg:p-10 flex flex-col border border-white/20 shadow-2xl bg-white/70 overflow-hidden relative group">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 z-10 gap-4">
          <div>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-none mb-2">Tráfico Operativo</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Visualización de carga semanal</p>
          </div>
          <div className="flex gap-2 glass p-1.5 rounded-2xl bg-slate-50 border-slate-200">
            <button className="px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-orange-500 transition-colors">Día</button>
            <button className="bg-orange-500 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-orange-500/30">Semana</button>
          </div>
        </div>
        
        <div className="flex-1 h-72 w-full z-10">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 'bold', fill: '#94a3b8'}} dy={15} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '2rem', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', padding: '1.5rem', fontWeight: 'bold' }}
                cursor={{ stroke: '#f59e0b', strokeWidth: 2, strokeDasharray: '8 8' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#f59e0b" 
                strokeWidth={6}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                animationDuration={2500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
           <TrendingUp size={120} strokeWidth={1} />
        </div>
      </div>

      {/* Actionable Insights Panel */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <div className="glass-card rounded-[3rem] p-8 flex-1 border border-white/20 shadow-xl bg-gradient-to-br from-slate-900/10 to-transparent flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-orange-100 text-orange-500 rounded-2xl shadow-sm ring-1 ring-orange-500/20">
               <Sparkles size={20} />
            </div>
            <h3 className="text-xl font-black text-slate-800 tracking-tighter uppercase">Insights del Negocio</h3>
          </div>
          <div className="space-y-6 flex-1">
            {[
              { title: 'Optimización de Ruta', desc: 'Hay 4 entregas próximas en el mismo sector. Sugerido: Moto 02.', icon: '⚡', color: 'bg-blue-500' },
              { title: 'Fidelización VIP', desc: 'Antonela no ha visitado el local hace 15 días. Enviar oferta.', icon: '💎', color: 'bg-purple-500' },
              { title: 'Alerta de Insumos', desc: 'Quedan 2 garrafas de suavizante. Reponer antes del viernes.', icon: '🧪', color: 'bg-red-500' }
            ].map((insight, i) => (
              <div key={i} className="group cursor-pointer p-4 rounded-3xl hover:bg-white/40 border border-transparent hover:border-white/50 transition-all">
                <div className="flex items-start gap-4 mb-2">
                   <span className="text-3xl group-hover:rotate-12 transition-transform">{insight.icon}</span>
                   <div>
                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest group-hover:text-orange-500 transition-colors mb-1">{insight.title}</h4>
                     <p className="text-[10px] text-slate-400 font-bold leading-relaxed">{insight.desc}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 py-4 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl shadow-2xl hover:bg-orange-600 transition-all flex items-center justify-center gap-2">
            Generar Reporte Detallado <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Interactive Activity Table */}
      <div className="col-span-12 glass-card rounded-[3.5rem] p-8 lg:p-12 border border-white/20 shadow-2xl bg-white/60">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <div>
            <h3 className="text-3xl font-black text-slate-800 tracking-tighter leading-none mb-2">Monitor Operativo</h3>
            <p className="text-xs text-slate-400 font-black uppercase tracking-[0.3em]">Cola de trabajo en tiempo real</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-4 border-white glass flex items-center justify-center text-[10px] font-black text-slate-400 bg-white">
                    OP{i}
                  </div>
                ))}
             </div>
             <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
             <button className="text-xs font-black text-orange-500 hover:text-orange-600 flex items-center gap-2 group tracking-widest uppercase py-2 px-4 rounded-xl hover:bg-orange-50 transition-all">
              Gestión Avanzada <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[11px] text-slate-400 uppercase tracking-[0.25em] font-black border-b border-slate-100/50">
                <th className="pb-8 pl-4">ID Ticket</th>
                <th className="pb-8">Titular de Orden</th>
                <th className="pb-8">Fase de Lavado</th>
                <th className="pb-8">Inversión</th>
                <th className="pb-8 text-right pr-4">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50/50">
              {latestOrders.length > 0 ? latestOrders.map((order) => (
                <tr key={order.id} className="group hover:bg-white/80 transition-all cursor-pointer rounded-2xl">
                  <td className="py-6 pl-4">
                    <span className="font-black text-sm text-slate-400 group-hover:text-orange-500 transition-colors uppercase">{order.id}</span>
                  </td>
                  <td className="py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-slate-100 to-white flex items-center justify-center text-slate-400 font-black text-xs group-hover:from-orange-500 group-hover:to-amber-400 group-hover:text-white transition-all shadow-sm border border-slate-200/50">
                        {order.customerName.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-base font-black text-slate-800 tracking-tight leading-none mb-1">{order.customerName}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Cliente Regular</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-6">
                    <div className="flex items-center gap-3">
                      <span className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm ${STATUS_COLORS[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-6">
                    <div className="flex flex-col">
                      <span className="text-base font-black text-slate-800 tracking-tighter">${order.totalAmount.toFixed(2)}</span>
                      <span className="text-[9px] font-black text-green-500 uppercase">Pagado</span>
                    </div>
                  </td>
                  <td className="py-6 text-right pr-4">
                    <div className="flex justify-end">
                      <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-slate-200 group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-2xl group-hover:shadow-orange-500/30 transition-all hover:scale-110">
                        <ArrowRight size={22} />
                      </div>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <div className="flex flex-col items-center opacity-30">
                      <AlertCircle size={48} className="mb-4" />
                      <p className="font-black uppercase tracking-widest text-slate-400">Sin actividad reciente</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
