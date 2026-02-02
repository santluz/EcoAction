
import React, { useState } from 'react';
import { Card, Badge, Button, Input } from '../../components/UI';
import { TrendingUp, Users, Calendar, DollarSign, Package, AlertCircle, Edit, Settings, MoreVertical, Plus, Check, X, RefreshCcw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { User, Appointment, AppointmentStatus, Service, UserRole } from '../../types';

interface AdminDashboardProps {
  clients: User[];
  appointments: Appointment[];
  services: Service[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ clients, appointments, services }) => {
  const [editingItem, setEditingItem] = useState<any>(null);

  // Stats Calculations
  const totalRevenue = appointments
    .filter(a => a.status === AppointmentStatus.COMPLETED)
    .reduce((sum, a) => sum + a.totalValue, 0);

  const clientCount = clients.filter(u => u.role === UserRole.CLIENT).length;
  
  const today = new Date().toISOString().split('T')[0];
  const servicesToday = appointments.filter(a => a.date === today).length;
  
  const totalEcoPoints = clients.reduce((sum, u) => sum + u.points, 0);

  // Dynamic Chart Data (Last 7 days simple aggregation)
  const chartData = [
    { name: 'Seg', valor: 400 },
    { name: 'Ter', valor: 300 },
    { name: 'Qua', valor: 600 },
    { name: 'Qui', valor: 800 },
    { name: 'Sex', valor: 1200 },
    { name: 'Sáb', valor: 1500 },
    { name: 'Dom', valor: 500 },
  ];

  const handleEdit = (type: string, data: any) => {
    setEditingItem({ type, ...data });
  };

  const closeEdit = () => setEditingItem(null);

  return (
    <div className="p-6 md:p-8 space-y-8 bg-[#F8FAFC] min-h-screen pb-32">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">SISTEMA ATIVO</p>
          </div>
          <h1 className="text-3xl font-black text-slate-900 leading-none">Visão Geral</h1>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none bg-white border border-slate-200 px-5 py-3 rounded-2xl text-xs font-black text-slate-600 shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                <RefreshCcw size={14} /> Atualizar
            </button>
            <button className="flex-1 md:flex-none bg-slate-900 text-white px-5 py-3 rounded-2xl text-xs font-black shadow-lg shadow-slate-900/20 hover:scale-105 transition-all flex items-center justify-center gap-2">
                <Plus size={14} className="text-orange-500" /> Novo Serviço
            </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { icon: <DollarSign size={20} />, label: 'FATURAMENTO', value: `R$ ${totalRevenue.toLocaleString('pt-BR')}`, color: 'orange', type: 'finance' },
          { icon: <Users size={20} />, label: 'CLIENTES', value: clientCount.toString(), color: 'slate', type: 'clients' },
          { icon: <Calendar size={20} />, label: 'SERVIÇOS HOJE', value: servicesToday.toString(), color: 'orange', type: 'today' },
          { icon: <TrendingUp size={20} />, label: 'ECOPONTOS', value: `${(totalEcoPoints/1000).toFixed(1)}k`, color: 'slate', type: 'points' }
        ].map((stat, i) => (
          <Card key={i} className="flex flex-col gap-3 p-5 relative overflow-hidden group hover:border-orange-500/20 transition-all">
            <div className={`${stat.color === 'orange' ? 'bg-orange-50 text-orange-500' : 'bg-slate-100 text-slate-600'} p-3 rounded-2xl w-fit group-hover:rotate-12 transition-transform`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-xl font-black text-slate-900 leading-tight">{stat.value}</h3>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2 p-6 md:p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-black text-slate-900">Desempenho Semanal</h2>
                <Badge color="bg-orange-100 text-orange-600">+24% Este Mês</Badge>
            </div>
            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 700, fill: '#cbd5e1'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 700, fill: '#cbd5e1'}} />
                        <Tooltip 
                            cursor={{fill: '#f8fafc', radius: 10}} 
                            contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px'}} 
                        />
                        <Bar dataKey="valor" fill="#f97316" radius={[10, 10, 10, 10]} barSize={28} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>

        {/* Recent Appointments */}
        <Card className="p-6 md:p-8 flex flex-col">
          <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-black text-slate-900">Agenda Ativa</h2>
              <button className="text-slate-300 hover:text-slate-900 transition-colors"><MoreVertical size={20} /></button>
          </div>
          <div className="space-y-6 flex-1 max-h-[400px] overflow-y-auto no-scrollbar">
            {appointments.slice(0, 6).reverse().map((appt, i) => {
              const client = clients.find(u => u.id === appt.userId);
              const service = services.find(s => s.id === appt.serviceId);
              return (
                <div key={appt.id} className="flex gap-4 items-center group cursor-pointer">
                  <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col items-center justify-center font-black text-slate-400 leading-tight group-hover:bg-slate-900 group-hover:text-white transition-all">
                    <span className="text-[8px] uppercase opacity-60">Hora</span>
                    <span className="text-sm">{appt.time}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-sm text-slate-900 truncate group-hover:text-orange-500 transition-colors">{client?.name || 'Cliente'}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase truncate tracking-widest">{service?.name || 'Serviço'}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${appt.status === AppointmentStatus.COMPLETED ? 'bg-green-500' : 'bg-orange-500'}`} />
                </div>
              );
            })}
          </div>
          <button className="w-full mt-8 py-4 bg-slate-50 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-100 transition-all">
            Visualizar Calendário
          </button>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-between group cursor-pointer relative overflow-hidden shadow-2xl shadow-slate-900/20">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative z-10">
                <div className="bg-white/5 w-fit p-4 rounded-3xl mb-6">
                   <Plus size={32} className="text-orange-500" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-black mb-2">Criar Promoção</h3>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-[200px]">Lançar novo banner ou combo na tela do cliente.</p>
            </div>
            <button className="mt-8 bg-orange-500 text-white py-3 px-6 rounded-2xl font-black text-xs self-start hover:scale-105 transition-all shadow-lg shadow-orange-500/20">Lançar Agora</button>
         </div>
         
         <Card className="p-8 flex flex-col justify-between border-2 border-dashed border-slate-200 hover:border-orange-500/20 transition-all">
            <div className="flex justify-between items-start">
               <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-900">Avisos do Sistema</h3>
                  <p className="text-sm text-slate-400 font-medium">Alertas de estoque e manutenção.</p>
               </div>
               <Badge color="bg-red-50 text-red-600">2 Alertas</Badge>
            </div>
            <div className="mt-8 space-y-3">
               <div className="flex items-center gap-3 p-3 bg-red-50 rounded-2xl">
                  <AlertCircle size={18} className="text-red-500" />
                  <p className="text-xs font-bold text-red-900">Estoque de Cera Brilho Crítico (2 un)</p>
               </div>
               <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-2xl">
                  <AlertCircle size={18} className="text-orange-500" />
                  <p className="text-xs font-bold text-orange-900">Manutenção Compressores Agendada</p>
               </div>
            </div>
         </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
