
import React from 'react';
import { Search, Bell, Sun, Moon, LogOut, Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const activeItem = NAVIGATION_ITEMS.find(item => item.id === activeTab);

  return (
    <div className="relative min-h-screen w-full flex overflow-hidden bg-slate-950 font-sans">
      {/* Background Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=2000&q=80')` }}
      >
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]"></div>
      </div>

      {/* Sidebar - Desktop */}
      <aside className="relative z-20 hidden lg:flex w-64 flex-col py-8 glass m-4 rounded-3xl border border-white/10 shadow-2xl">
        <div className="px-6 mb-10 flex items-center gap-3">
          <div className="bg-orange-500 p-2.5 rounded-xl shadow-lg shadow-orange-500/40 transform -rotate-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 21C5.34315 21 4 19.6569 4 18V6C4 4.34315 5.34315 3 7 3H17C18.6569 3 20 4.34315 20 6V18C20 19.6569 18.6569 21 17 21H7Z"/>
              <circle cx="12" cy="13" r="3"/>
            </svg>
          </div>
          <div>
            <h2 className="text-white font-black tracking-tighter text-xl leading-none">LaundryOS</h2>
            <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest mt-1">Supreme Edition</p>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1.5">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/30 translate-x-1' 
                : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'} transition-transform`}>
                {item.icon}
              </span>
              <span className="text-sm font-bold tracking-tight">{item.label}</span>
              {activeTab === item.id && (
                <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_white]"></div>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto px-6 space-y-6">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <p className="text-[10px] text-white/40 font-bold uppercase mb-1.5 tracking-tighter">Status de Servidor</p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/80 font-bold">Online • US-EAST</span>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
          <button className="w-full flex items-center gap-3 text-white/40 hover:text-red-400 transition-colors text-xs font-black uppercase tracking-widest group">
            <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Mobile Menu Trigger */}
      <button 
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden absolute top-6 left-6 z-30 p-2 bg-orange-500 rounded-xl text-white shadow-lg"
      >
        <Menu size={24} />
      </button>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md">
          <div className="w-72 h-full glass p-8 flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-white font-black text-2xl">Menu</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white/60"><X size={24} /></button>
            </div>
            <nav className="flex-1 space-y-4">
              {NAVIGATION_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold ${activeTab === item.id ? 'bg-orange-500 text-white' : 'text-white/60'}`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col p-4 lg:p-6 lg:pl-0 w-full overflow-hidden">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 px-4 gap-4">
          <div className="flex flex-col">
            <h1 className="text-3xl lg:text-4xl font-black text-white tracking-tight drop-shadow-md">
              {activeItem?.label || 'General'}
            </h1>
            <p className="text-white/50 text-xs font-bold uppercase tracking-widest mt-1">
              {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })} • <span className="text-orange-400">Terminal 001</span>
            </p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative glass rounded-2xl flex items-center px-4 py-2.5 flex-1 md:w-80 lg:w-96 border border-white/10 focus-within:border-orange-500/50 transition-colors shadow-xl">
              <Search size={18} className="text-white/30 mr-3" />
              <input 
                type="text" 
                placeholder="Buscar órdenes o clientes..." 
                className="bg-transparent border-none outline-none text-white text-sm w-full placeholder:text-white/20"
              />
            </div>
            
            <div className="flex items-center gap-3 shrink-0">
              <button className="glass p-2.5 rounded-xl text-white/80 hover:bg-white/10 transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-slate-900 shadow-[0_0_5px_red]"></span>
              </button>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white font-black text-sm shadow-xl shadow-orange-500/20 border border-white/20 cursor-pointer hover:scale-105 transition-transform">
                AD
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-hidden relative">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
