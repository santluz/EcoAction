
import React, { useState } from 'react';
import { Input, Button } from '../components/UI';
import { ArrowLeft, Check, CarFront, User as UserIcon, ShieldCheck } from 'lucide-react';

const RegisterView: React.FC<{ onRegister: (data: any) => void; onGoLogin: () => void }> = ({ onRegister, onGoLogin }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', plate: '', model: '', year: '', password: ''
  });

  const formatPhone = (value: string) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, '');
    const phoneNumberLength = phoneNumber.length;
    if (phoneNumberLength <= 2) return `(${phoneNumber}`;
    if (phoneNumberLength <= 7) return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2)}`;
    return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2, 7)}-${phoneNumber.slice(7, 11)}`;
  };

  const handleChange = (field: string, value: string) => {
    let finalValue = value;
    if (field === 'phone') {
      finalValue = formatPhone(value);
    }
    setFormData(prev => ({ ...prev, [field]: finalValue }));
  };

  const isStep1Valid = formData.name.length > 3 && formData.email.includes('@') && formData.phone.length >= 14 && formData.password.length >= 6;
  const isStep2Valid = formData.model.length >= 2 && formData.plate.length >= 7;

  const handleFinish = () => {
    if (isStep1Valid && isStep2Valid) {
      onRegister(formData);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col p-8 md:justify-center animate-in fade-in duration-700">
      <div className="max-w-md mx-auto w-full space-y-8">
        <button onClick={onGoLogin} className="group flex items-center gap-2 text-slate-400 font-black uppercase text-[10px] tracking-widest hover:text-slate-900 transition-all">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Voltar ao Início
        </button>

        <div className="space-y-2">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Crie sua conta</h1>
          <p className="text-slate-500 font-medium">Junte-se à estética automotiva de elite.</p>
        </div>

        {/* Custom Step Indicator */}
        <div className="flex items-center gap-3">
           <div className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-orange-500 shadow-sm shadow-orange-500/20' : 'bg-slate-200'}`} />
           <div className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-orange-500 shadow-sm shadow-orange-500/20' : 'bg-slate-200'}`} />
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            {step === 1 ? <UserIcon size={120} /> : <CarFront size={120} />}
          </div>

          {step === 1 ? (
            <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
              <div className="flex items-center gap-3 mb-2">
                 <div className="bg-orange-50 p-2 rounded-xl text-orange-500"><UserIcon size={18} /></div>
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Dados Pessoais</span>
              </div>
              <Input label="Nome Completo" value={formData.name} onChange={e => handleChange('name', e.target.value)} placeholder="Como devemos te chamar?" />
              <Input label="E-mail" type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} placeholder="exemplo@email.com" />
              <Input label="WhatsApp" value={formData.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="(11) 99999-9999" />
              <Input label="Senha de Acesso" type="password" value={formData.password} onChange={e => handleChange('password', e.target.value)} placeholder="Mínimo 6 caracteres" />
              
              <Button 
                className="w-full py-5 mt-4 text-lg" 
                onClick={() => setStep(2)}
                disabled={!isStep1Valid}
              >
                Próximo Passo
              </Button>
            </div>
          ) : (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500 relative z-10">
              <div className="flex items-center gap-3 mb-2">
                 <div className="bg-orange-50 p-2 rounded-xl text-orange-500"><CarFront size={18} /></div>
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sobre seu Veículo</span>
              </div>
              <Input label="Modelo do Veículo" value={formData.model} onChange={e => handleChange('model', e.target.value)} placeholder="Ex: Jeep Compass" />
              <div className="grid grid-cols-2 gap-4">
                 <Input label="Ano" value={formData.year} onChange={e => handleChange('year', e.target.value)} placeholder="Ex: 2023" />
                 <Input label="Placa" value={formData.plate} onChange={e => handleChange('plate', e.target.value)} placeholder="ABC-1234" />
              </div>
              
              <div className="flex flex-col gap-3 mt-6">
                  <Button className="w-full py-5 text-lg" onClick={handleFinish} disabled={!isStep2Valid}>
                    <Check size={20} /> Finalizar Cadastro
                  </Button>
                  <button 
                    className="w-full py-2 text-slate-400 font-black uppercase text-[10px] tracking-widest hover:text-slate-600 transition-all" 
                    onClick={() => setStep(1)}
                  >
                    Voltar para dados pessoais
                  </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-3 text-slate-400">
           <ShieldCheck size={16} />
           <p className="text-[10px] font-bold uppercase tracking-widest">Dados protegidos por EcoAction Safe</p>
        </div>
      </div>
    </div>
  );
};

export default RegisterView;
