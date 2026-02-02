
import React, { useState } from 'react';
import { Service, Appointment, AppointmentStatus } from '../../types';
import { Button, Card, Badge } from '../../components/UI';
import { Calendar as CalendarIcon, Clock, CheckCircle, ChevronRight, Check, ChevronLeft } from 'lucide-react';

interface BookingViewProps {
  onNavigate: (path: string) => void;
  services: Service[];
  onAddAppointment: (appt: Omit<Appointment, 'id'>) => void;
  userId: string;
}

const BookingView: React.FC<BookingViewProps> = ({ onNavigate, services, onAddAppointment, userId }) => {
  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [time, setTime] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const times = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const firstDay = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  const isSelected = (day: number) => {
    return selectedDate?.getDate() === day && 
           selectedDate?.getMonth() === currentMonth.getMonth() && 
           selectedDate?.getFullYear() === currentMonth.getFullYear();
  };

  const isPast = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  const handleConfirm = () => {
    if (selectedServiceId && selectedDate && time) {
      const service = services.find(s => s.id === selectedServiceId);
      onAddAppointment({
        userId,
        serviceId: selectedServiceId,
        date: selectedDate.toISOString().split('T')[0],
        time,
        status: AppointmentStatus.SCHEDULED,
        totalValue: service?.price || 0
      });
      setStep(3);
    }
  };

  if (step === 3) {
    return (
      <div className="p-10 h-screen flex flex-col items-center justify-center text-center space-y-10 animate-in zoom-in-95 duration-500">
        <div className="w-32 h-32 bg-orange-500 rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/40 relative">
          <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-20"></div>
          <Check size={64} className="text-white relative z-10" />
        </div>
        <div className="space-y-3">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Agendamento Realizado!</h1>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">Sua reserva na EcoAction foi confirmada. Prepare seu veículo para a transformação.</p>
        </div>
        <Card className="w-full bg-slate-900 text-white border-none p-8">
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] mb-2">DETALHES DA RESERVA</p>
            <p className="font-black text-2xl tracking-tight">
              {selectedDate ? selectedDate.toLocaleDateString('pt-BR') : '--/--/----'} às {time}
            </p>
        </Card>
        <Button className="w-full py-5 text-lg" onClick={() => onNavigate('/home')}>
          Voltar ao Painel
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500 pb-32">
      <div className="flex items-center gap-4">
         <div className="bg-orange-500 p-3 rounded-2xl text-white shadow-lg">
            <CalendarIcon size={24} />
         </div>
         <div>
            <h1 className="text-2xl font-black text-slate-900 leading-none">Novo Agendamento</h1>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Passo {step} de 2</p>
         </div>
      </div>

      <div className="flex items-center gap-3">
        <div className={`h-2 rounded-full flex-1 transition-all duration-500 ${step >= 1 ? 'bg-orange-500 shadow-sm shadow-orange-500/40' : 'bg-slate-200'}`} />
        <div className={`h-2 rounded-full flex-1 transition-all duration-500 ${step >= 2 ? 'bg-orange-500 shadow-sm shadow-orange-500/40' : 'bg-slate-200'}`} />
      </div>

      {step === 1 ? (
        <div className="space-y-6 animate-in fade-in duration-500">
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Escolha seu serviço de estética:</p>
          <div className="space-y-4">
            {services.map(service => (
              <Card 
                key={service.id} 
                onClick={() => setSelectedServiceId(service.id)}
                className={`flex justify-between items-center p-6 border-2 transition-all duration-300 ${selectedServiceId === service.id ? 'border-orange-500 bg-orange-50/30' : 'border-transparent'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md">
                     <img src={service.imageUrl} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900">{service.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{service.durationMinutes} MIN • R$ {service.price.toFixed(2)}</p>
                  </div>
                </div>
                {selectedServiceId === service.id ? <div className="bg-orange-500 p-1.5 rounded-full text-white"><Check size={16} /></div> : <ChevronRight className="text-slate-300" />}
              </Card>
            ))}
          </div>
          <Button 
            disabled={!selectedServiceId} 
            className="w-full py-5 mt-8 text-lg" 
            onClick={() => setStep(2)}
          >
            Escolher Data e Hora
          </Button>
        </div>
      ) : (
        <div className="space-y-8 animate-in slide-in-from-right duration-500">
           <div className="space-y-4">
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Selecione o dia:</p>
              <Card className="p-6 border-none shadow-xl bg-white overflow-hidden">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </h3>
                  <div className="flex gap-2">
                    <button onClick={handlePrevMonth} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all">
                      <ChevronLeft size={20} />
                    </button>
                    <button onClick={handleNextMonth} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => (
                    <span key={d} className="text-[10px] font-black text-slate-300 uppercase">{d}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {blanks.map(b => <div key={`b-${b}`} className="aspect-square" />)}
                  {days.map(d => {
                    const disabled = isPast(d);
                    const selected = isSelected(d);
                    return (
                      <button
                        key={d}
                        disabled={disabled}
                        onClick={() => setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d))}
                        className={`aspect-square flex items-center justify-center rounded-2xl text-xs font-bold transition-all ${selected ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-110 z-10' : disabled ? 'text-slate-200 cursor-not-allowed' : 'text-slate-600 hover:bg-orange-50 hover:text-orange-500'}`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </Card>
           </div>

           <div className="space-y-4">
            <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Horários disponíveis:</p>
            <div className="grid grid-cols-4 gap-3">
                {times.map(t => (
                  <button key={t} onClick={() => setTime(t)} className={`py-4 rounded-2xl text-xs font-black transition-all border-2 ${time === t ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 hover:border-orange-200'}`}>
                    {t}
                  </button>
                ))}
            </div>
           </div>

           <div className="pt-6 space-y-4">
              <Button disabled={!selectedDate || !time} className="w-full py-5 text-lg" onClick={handleConfirm}>
                Confirmar Reserva
              </Button>
              <button className="w-full py-2 text-slate-400 font-black uppercase text-[10px] tracking-widest" onClick={() => setStep(1)}>
                Voltar e alterar serviço
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default BookingView;
