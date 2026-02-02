
import React from 'react';
import { User } from '../../types';
import { MOCK_SERVICES, MOCK_PROMOTIONS } from '../../data/mockData';
import { Card, Badge, Button } from '../../components/UI';
import { Sparkles, ArrowRight, Clock, Droplets, ShieldCheck, Zap } from 'lucide-react';

const ClientHome: React.FC<{ user: User; onNavigate: (path: string) => void }> = ({ user, onNavigate }) => {
  const firstName = user.name.split(' ')[0];

  return (
    <div className="p-6 space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-orange-500 shadow-lg shadow-orange-500/20">
              <img src="logo.png" alt="EcoAction" className="w-full h-full object-cover" />
           </div>
           <div>
              <h1 className="text-2xl font-black text-slate-900 leading-none">Olá, {firstName}!</h1>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1">Status: Premium</p>
           </div>
        </div>
        <div className="bg-slate-900 px-4 py-2.5 rounded-2xl flex items-center gap-2 border border-slate-800 shadow-xl">
            <Zap size={16} className="text-orange-500 fill-orange-500" />
            <span className="text-white font-black">{user.points} <span className="text-slate-500 text-[10px]">PTS</span></span>
        </div>
      </div>

      {/* Promotions Banner */}
      <div className="relative w-full overflow-x-auto flex gap-6 no-scrollbar pb-2">
        {MOCK_PROMOTIONS.map(promo => (
          <div key={promo.id} className="min-w-[320px] h-48 rounded-[2.5rem] relative overflow-hidden flex-shrink-0 group shadow-2xl">
            <img src={promo.imageUrl} alt={promo.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent p-8 flex flex-col justify-end">
                <Badge color="bg-orange-500 text-white">PROMOÇÃO LIMITADA</Badge>
                <h3 className="text-white font-black text-2xl mt-2 tracking-tight">{promo.title}</h3>
                <p className="text-slate-300 text-sm font-medium mt-1">{promo.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Action */}
      <Card className="bg-slate-900 text-white border-none shadow-2xl flex items-center justify-between p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full"></div>
          <div className="space-y-2 relative z-10">
            <h3 className="font-black text-xl tracking-tight">Próximo Agendamento</h3>
            <div className="flex items-center gap-2 text-orange-400 font-bold">
               <Badge color="bg-orange-500/20 text-orange-500">Pendente</Badge>
               <span className="text-sm">Polimento Automotivo</span>
            </div>
            <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mt-2">15 Jun às 10:00</p>
          </div>
          <div className="bg-orange-500/20 p-5 rounded-[2rem] relative z-10 group-hover:scale-110 transition-transform">
            <Clock className="text-orange-500" size={32} />
          </div>
      </Card>

      {/* Services Grid */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-black text-slate-900">Serviços Elite</h2>
              <div className="w-10 h-1 bg-orange-500 mt-1 rounded-full"></div>
            </div>
            <button className="text-orange-500 text-xs font-black uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
              Ver Catálogo <ArrowRight size={14} />
            </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MOCK_SERVICES.map(service => (
            <Card key={service.id} className="flex gap-5 p-4 items-center group">
              <div className="w-24 h-24 rounded-3xl overflow-hidden flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform duration-500">
                <img src={service.imageUrl} className="w-full h-full object-cover" alt={service.name} />
              </div>
              <div className="flex-1">
                <h4 className="font-black text-slate-900 text-lg leading-tight">{service.name}</h4>
                <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-2">
                    <span className="flex items-center gap-1"><Clock size={12} className="text-orange-500" /> {service.durationMinutes} MIN</span>
                    <span className="text-orange-500 font-black text-sm tracking-normal">R$ {service.price.toFixed(2)}</span>
                </div>
                <button 
                  onClick={() => onNavigate('/booking')} 
                  className="mt-3 text-[10px] font-black text-orange-500 uppercase tracking-widest border-b-2 border-orange-500/20 hover:border-orange-500 transition-all pb-0.5"
                >
                  Reservar Horário
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Eco Impact (Updated branding) */}
      <div className="bg-[#fff7ed] rounded-[2.5rem] p-8 border border-orange-100 flex gap-6 items-center shadow-sm">
          <div className="bg-orange-500 p-5 rounded-3xl shadow-xl shadow-orange-500/20 rotate-3">
            <Droplets className="text-white" size={28} />
          </div>
          <div>
            <h4 className="font-black text-slate-900 text-lg">Impacto EcoAction</h4>
            <p className="text-sm text-slate-500 font-medium leading-relaxed mt-1">Sua escolha salvou <span className="text-orange-600 font-black">120L de água</span> hoje. Estética impecável com consciência ambiental.</p>
          </div>
      </div>
    </div>
  );
};

export default ClientHome;
