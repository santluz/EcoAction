
import React, { useState } from 'react';
import { Card, Badge, Button, Input } from '../../components/UI';
import { Plus, Edit2, Trash2, Clock, DollarSign, Image as ImageIcon, Check, X } from 'lucide-react';
import { Service } from '../../types';

interface AdminServicesProps {
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
}

const AdminServices: React.FC<AdminServicesProps> = ({ services, setServices }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    if (confirm('Deseja realmente remover este serviço do catálogo?')) {
      setServices(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8 bg-[#F8FAFC] min-h-screen pb-32 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Catálogo Elite</h1>
          <p className="text-slate-500 font-medium">Gestão de serviços e precificação.</p>
        </div>
        <button onClick={() => setIsAdding(true)} className="w-full md:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-2xl font-black shadow-xl shadow-slate-900/20 hover:scale-105 transition-all">
          <Plus size={20} className="text-orange-500" /> Novo Serviço
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.id} className="p-0 overflow-hidden flex flex-col group relative border-none shadow-lg">
            <div className="h-40 w-full relative">
              <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={() => setEditingId(service.id)} className="p-2 bg-white/90 backdrop-blur-sm rounded-xl text-slate-700 hover:bg-slate-900 hover:text-white transition-all shadow-lg"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(service.id)} className="p-2 bg-white/90 backdrop-blur-sm rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg"><Trash2 size={16} /></button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                 <Badge color="bg-orange-500 text-white uppercase">{service.category}</Badge>
              </div>
            </div>
            
            <div className="p-5 space-y-3 flex-1 flex flex-col">
              <div className="flex justify-between items-start">
                 <h3 className="font-black text-lg text-slate-900">{service.name}</h3>
                 <span className="text-xl font-black text-orange-600">R$ {service.price.toFixed(2)}</span>
              </div>
              <p className="text-xs text-slate-500 font-medium leading-relaxed flex-1 line-clamp-2">{service.description}</p>
              <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><Clock size={14} /> {service.durationMinutes} min</span>
                <span className="flex items-center gap-1.5 font-bold text-orange-500"><DollarSign size={14} /> Premium</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {(isAdding || editingId) && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
           <Card className="max-w-xl w-full p-8 shadow-2xl animate-in zoom-in-95 duration-300 space-y-6">
              <div className="flex justify-between items-center">
                 <h2 className="text-2xl font-black text-slate-900">{isAdding ? 'Novo Serviço' : 'Editar Serviço'}</h2>
                 <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="p-2 hover:bg-slate-100 rounded-full transition-all"><X size={24} /></button>
              </div>
              <div className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Nome do Serviço" value={isAdding ? "" : services.find(s => s.id === editingId)?.name || ""} onChange={() => {}} />
                    <Input label="Categoria" value={isAdding ? "" : services.find(s => s.id === editingId)?.category || ""} onChange={() => {}} />
                 </div>
                 <div className="flex gap-4 pt-4">
                    <Button variant="outline" className="flex-1 py-4" onClick={() => { setIsAdding(false); setEditingId(null); }}>Cancelar</Button>
                    <Button className="flex-1 py-4 bg-slate-900" onClick={() => { setIsAdding(false); setEditingId(null); }}><Check size={18} className="text-orange-500" /> Salvar</Button>
                 </div>
              </div>
           </Card>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
