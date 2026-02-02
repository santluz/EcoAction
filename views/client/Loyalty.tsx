
import React from 'react';
import { User } from '../../types';
import { Card, Button, Badge } from '../../components/UI';
import { Gift, Zap, Info, ArrowUpRight, History, Trophy } from 'lucide-react';

const LoyaltyView: React.FC<{ user: User }> = ({ user }) => {
  const nextReward = 1000;
  const progress = (user.points / nextReward) * 100;

  const benefits = [
    { title: '10% OFF', description: 'Com 500 EcoPontos', points: 500 },
    { title: 'Lavagem Grátis', description: 'Com 1000 EcoPontos', points: 1000 },
    { title: 'Higienização Grátis', description: 'Com 2500 EcoPontos', points: 2500 },
  ];

  return (
    <div className="p-6 space-y-10 animate-in fade-in duration-700">
      <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/5">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Trophy size={180} />
        </div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500/10 blur-[80px] rounded-full"></div>
        
        <div className="relative z-10 space-y-8">
            <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-orange-500 font-black text-[10px] tracking-[0.4em] uppercase">Membro Premium</span>
                  <h2 className="text-xl font-black tracking-tight mt-1">EcoAction Rewards</h2>
                </div>
                <Badge color="bg-orange-500 text-white shadow-lg shadow-orange-500/20">NÍVEL PLATINA</Badge>
            </div>

            <div className="flex items-end gap-3">
                <h1 className="text-7xl font-black tracking-tighter">{user.points}</h1>
                <span className="text-orange-500 font-black mb-3 tracking-widest uppercase text-sm">Pontos</span>
            </div>

            <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <span>SEU PROGRESSO</span>
                    <span className="text-white">META: {nextReward} PTS</span>
                </div>
                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-1 border border-white/5">
                    <div 
                        className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(249,115,22,0.5)]" 
                        style={{ width: `${Math.min(progress, 100)}%` }} 
                    />
                </div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-center mt-2">Faltam {nextReward - user.points} pontos para sua próxima recompensa gratuita</p>
            </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-end">
            <h2 className="text-2xl font-black text-slate-900">Benefícios Ativos</h2>
            <button className="text-slate-400 hover:text-orange-500 transition-colors">
              <History size={22} />
            </button>
        </div>
        <div className="space-y-4">
          {benefits.map((benefit, i) => (
            <Card key={i} className={`flex justify-between items-center p-6 border-none shadow-md ${user.points >= benefit.points ? 'bg-white ring-1 ring-orange-100' : 'opacity-40 bg-slate-50'}`}>
              <div className="flex gap-5 items-center">
                <div className={`p-4 rounded-[1.5rem] shadow-sm ${user.points >= benefit.points ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                    <Zap size={24} className={user.points >= benefit.points ? 'fill-white' : ''} />
                </div>
                <div>
                    <h4 className="font-black text-slate-900 text-lg leading-none">{benefit.title}</h4>
                    <p className="text-sm text-slate-500 font-medium mt-1">{benefit.description}</p>
                </div>
              </div>
              <Button 
                variant={user.points >= benefit.points ? 'primary' : 'outline'} 
                className="text-[10px] uppercase tracking-widest px-6"
                disabled={user.points < benefit.points}
              >
                Resgatar
              </Button>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 rounded-[2rem] p-8 flex gap-6 items-start border border-white/5 shadow-2xl">
          <Info className="text-orange-500 shrink-0 mt-1" size={24} />
          <div className="space-y-2">
            <h4 className="text-white font-black text-sm uppercase tracking-widest">Regras do Programa</h4>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Ganhe 1 ponto para cada R$ 1,00 gasto. Pontos expiram em 12 meses. O resgate de serviços gratuitos está sujeito a disponibilidade de agenda. 
            </p>
          </div>
      </div>
    </div>
  );
};

export default LoyaltyView;
