
import React, { useState, useEffect } from 'react';
import { Input, Button } from '../components/UI';
import { Fingerprint, Lock, ShieldCheck, CarFront } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string, password?: string) => void;
  onGoRegister: () => void;
  registeredEmail?: string;
  registeredName?: string;
}

const LoginView: React.FC<LoginProps> = ({ onLogin, onGoRegister, registeredEmail, registeredName }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (email.trim().toLowerCase() === 'leo_admin') {
      setPassword('123456');
    } else if (email.trim().length > 3) {
      setPassword('password123');
    }
  }, [email]);

  useEffect(() => {
    if (registeredEmail) {
      setEmail(registeredEmail);
    }
  }, [registeredEmail]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-8 bg-[#f8fafc] md:bg-gray-100/50 py-12 relative overflow-hidden">
      {/* Elemento Decorativo de Marca */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-md w-full mx-auto space-y-10 p-0 md:p-14 md:bg-white md:rounded-[3rem] md:shadow-2xl md:border md:border-slate-100 animate-in fade-in slide-in-from-bottom-12 duration-1000 relative z-10">
        
        <div className="flex flex-col items-center text-center">
          <div className="w-32 h-32 mb-6 relative flex items-center justify-center group">
             <div className="absolute inset-0 bg-orange-500/20 blur-2xl rounded-full group-hover:bg-orange-500/30 transition-all duration-700"></div>
             <div className="bg-slate-900 w-24 h-24 rounded-[2rem] flex items-center justify-center shadow-2xl relative z-10 border border-orange-500/20 group-hover:scale-110 transition-transform duration-500">
                <CarFront size={48} className="text-orange-500" />
             </div>
             <img src="logo.png" alt="" className="absolute inset-0 w-full h-full object-contain opacity-10 pointer-events-none" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">EcoAction</h1>
          <div className="flex items-center gap-2 mt-2">
             <div className="h-[2px] w-6 bg-orange-500 rounded-full"></div>
             <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Estética Automotiva</p>
             <div className="h-[2px] w-6 bg-orange-500 rounded-full"></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="E-mail ou Usuário"
            placeholder="Ex: leo_admin"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="space-y-1">
            <Input
              label="Senha de Acesso"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="flex justify-end pt-1">
              <button type="button" className="text-xs font-black text-orange-500 hover:text-orange-600 transition-colors">Esqueci a senha</button>
            </div>
          </div>
          
          <Button type="submit" className="w-full py-5 text-lg font-black bg-[#1e293b] hover:bg-slate-900 shadow-2xl shadow-slate-900/20 active:scale-95">
             <Lock size={18} className="text-orange-500" /> Acessar Sistema
          </Button>
        </form>

        <div className="text-center">
          <p className="text-slate-400 font-bold">
            Novo por aqui? <button onClick={onGoRegister} className="text-[#1B4332] font-black underline decoration-2 decoration-orange-500/20 underline-offset-4 hover:decoration-orange-500 transition-all">Criar Conta</button>
          </p>
        </div>

        <div className="pt-10 border-t border-slate-100 space-y-5">
            <div className="flex items-center gap-3 justify-center">
                <div className="h-[1px] bg-slate-200 flex-1"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Acesso Rápido</span>
                <div className="h-[1px] bg-slate-200 flex-1"></div>
            </div>
            
            <div className="flex gap-4">
                <button 
                  type="button"
                  className="flex-1 flex flex-col items-center gap-2 p-4 rounded-3xl border-2 border-slate-100 hover:border-slate-900 hover:bg-white transition-all group"
                  onClick={() => onLogin(registeredEmail || 'cliente@email.com', 'password123')}
                >
                  <Fingerprint size={24} className="text-slate-300 group-hover:text-orange-500" />
                  <span className="text-[10px] font-black text-slate-400 group-hover:text-slate-900 uppercase text-center">
                    {registeredName ? registeredName.split(' ')[0] : 'Cliente'}
                  </span>
                </button>
                <button 
                  type="button"
                  className="flex-1 flex flex-col items-center gap-2 p-4 rounded-3xl border-2 border-slate-100 hover:border-slate-900 hover:bg-slate-50 transition-all group"
                  onClick={() => onLogin('leo_admin', '123456')}
                >
                  <ShieldCheck size={24} className="text-orange-500 opacity-40 group-hover:opacity-100" />
                  <span className="text-[10px] font-black text-slate-400 group-hover:text-slate-900 uppercase text-center">Leo Admin</span>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
