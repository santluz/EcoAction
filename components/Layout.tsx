
import React from 'react';
import { Home, Calendar, Star, User as UserIcon, LayoutDashboard, BarChart3, Settings, LogOut, Image as ImageIcon, Briefcase, Users } from 'lucide-react';
import { UserRole } from '../types';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

export const BottomNav: React.FC<{ currentPath: string; onNavigate: (path: string) => void }> = ({ currentPath, onNavigate }) => {
  const items: NavItem[] = [
    { icon: Home, label: 'Início', path: '/home' },
    { icon: Calendar, label: 'Agenda', path: '/booking' },
    { icon: Star, label: 'Pontos', path: '/loyalty' },
    { icon: UserIcon, label: 'Perfil', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-white/5 px-6 py-4 flex justify-between items-center z-50 safe-area-bottom shadow-[0_-10px_30px_rgba(0,0,0,0.3)]">
      {items.map((item) => {
        const isActive = currentPath === item.path;
        const Icon = item.icon;
        return (
          <button
            key={item.path}
            onClick={() => onNavigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-orange-500 scale-110' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <div className={`p-2 rounded-2xl ${isActive ? 'bg-orange-500/10' : ''}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'opacity-100' : 'opacity-50'}`}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export const AdminBottomNav: React.FC<{ currentPath: string; onNavigate: (path: string) => void; onLogout: () => void }> = ({ currentPath, onNavigate, onLogout }) => {
  const items: NavItem[] = [
    { icon: LayoutDashboard, label: 'Painel', path: '/admin' },
    { icon: Users, label: 'Clientes', path: '/admin/clients' },
    { icon: Calendar, label: 'Agenda', path: '/admin/appointments' },
    { icon: Briefcase, label: 'Serviços', path: '/admin/services' },
    { icon: BarChart3, label: 'Finanças', path: '/admin/finance' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-white/10 px-6 py-4 flex justify-between items-center z-50 safe-area-bottom shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      {items.map((item) => {
        const isActive = currentPath === item.path;
        const Icon = item.icon;
        return (
          <button
            key={item.path}
            onClick={() => onNavigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-orange-500 scale-110' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <div className={`p-2 rounded-2xl ${isActive ? 'bg-orange-500/10' : ''}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'opacity-100' : 'opacity-60'}`}>{item.label}</span>
          </button>
        );
      })}
      <button
        onClick={onLogout}
        className="flex flex-col items-center gap-1 text-red-500 hover:text-red-400 transition-all"
      >
        <div className="p-2 rounded-2xl hover:bg-red-500/10">
          <LogOut size={24} />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Sair</span>
      </button>
    </div>
  );
};

export const AdminSidebar: React.FC<{ currentPath: string; onNavigate: (path: string) => void; onLogout: () => void }> = ({ currentPath, onNavigate, onLogout }) => {
  return null;
};
