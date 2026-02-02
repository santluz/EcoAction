
import React from 'react';
import { Appointment, Service, User, AppointmentStatus } from '../../types';
import { Card, Badge } from '../../components/UI';
import { Calendar, Clock, Car, CheckCircle2, XCircle, Search, Filter } from 'lucide-react';

interface AdminAppointmentsProps {
  appointments: Appointment[];
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
  services: Service[];
  clients: User[];
}

const AdminAppointments: React.FC<AdminAppointmentsProps> = ({ appointments, onUpdateStatus, services, clients }) => {
  const getServiceLabel = (id: string) => services.find(s => s.id === id)?.name || 'Serviço';
  const getClientData = (id: string) => clients.find(c => c.id === id);
  
  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.SCHEDULED: return 'bg-blue-100 text-blue-700';
      case AppointmentStatus.COMPLETED: return 'bg-orange-100 text-orange-700';
      case AppointmentStatus.CANCELLED: return 'bg-red-100 text-red-700';
      case AppointmentStatus.IN_PROGRESS: return 'bg-slate-100 text-slate-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8 bg-[#F8FAFC] min-h-screen pb-32 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Agenda Elite</h1>
          <p className="text-slate-500 font-medium">Controle de atendimentos premium.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
             <input type="text" placeholder="Buscar cliente..." className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-sm" />
          </div>
          <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50"><Filter size={20} /></button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {appointments.slice().reverse().map((appt) => {
          const client = getClientData(appt.userId);
          return (
            <Card key={appt.id} className="p-0 overflow-hidden border-none shadow-md group">
              <div className="flex flex-col md:flex-row">
                <div className={`w-2 md:w-3 ${appt.status === AppointmentStatus.SCHEDULED ? 'bg-blue-500' : appt.status === AppointmentStatus.COMPLETED ? 'bg-orange-500' : 'bg-red-500'}`} />
                <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col md:flex-row gap-6 md:items-center">
                    <div className="flex flex-col items-center justify-center bg-slate-50 rounded-2xl px-4 py-2 border border-slate-100 min-w-[80px]">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hora</span>
                      <span className="text-xl font-black text-slate-900">{appt.time}</span>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                         <h3 className="font-black text-lg text-slate-900">{client?.name || 'Cliente'}</h3>
                         <Badge color={getStatusColor(appt.status)}>{appt.status}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
                         <span className="flex items-center gap-1.5"><Calendar size={14} /> {appt.date}</span>
                         <span className="flex items-center gap-1.5"><Car size={14} /> {client?.vehicle?.model || 'Veículo'} • {client?.vehicle?.plate || 'S/P'}</span>
                         <span className="flex items-center gap-1.5 font-bold text-orange-600"><CheckCircle2 size={14} /> {getServiceLabel(appt.serviceId)}</span>
                      </div>
                    </div>
                  </div>

                  {appt.status === AppointmentStatus.SCHEDULED && (
                    <div className="flex gap-2">
                      <button onClick={() => onUpdateStatus(appt.id, AppointmentStatus.CANCELLED)} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-100 text-red-500 font-bold text-xs hover:bg-red-50 transition-all"><XCircle size={16} /> Cancelar</button>
                      <button onClick={() => onUpdateStatus(appt.id, AppointmentStatus.COMPLETED)} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:scale-105 transition-all shadow-lg"><CheckCircle2 size={16} className="text-orange-500" /> Finalizar</button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminAppointments;
