
import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import { Card, Badge, Input, Button } from '../../components/UI';
import { Search, Trash2, Mail, Phone, Car, AlertTriangle, X, Check } from 'lucide-react';

interface AdminClientsProps {
  clients: User[];
  onDeleteClient: (id: string) => void;
  currentUser: User;
}

const AdminClients: React.FC<AdminClientsProps> = ({ clients, onDeleteClient, currentUser }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteClick = (id: string) => {
    if (id === currentUser.id) {
      alert("Você não pode excluir a sua própria conta de administrador.");
      return;
    }
    setConfirmDelete(id);
  };

  const executeDelete = () => {
    if (confirmDelete) {
      onDeleteClient(confirmDelete);
      setConfirmDelete(null);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8 bg-[#F8FAFC] min-h-screen pb-32 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Clientes Elite</h1>
          <p className="text-slate-500 font-medium">Gestão da base de usuários ativos.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Pesquisar por nome ou e-mail..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white shadow-sm font-medium text-sm"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <Card key={client.id} className="p-6 group relative overflow-hidden border-none shadow-md hover:shadow-xl transition-all">
            <div className="flex items-start gap-4">
               <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center font-black text-xl text-orange-500 shadow-lg relative overflow-hidden flex-shrink-0">
                  <span className="relative z-10">{client.name.charAt(0)}</span>
                  <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               </div>
               <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-black text-slate-900 truncate">{client.name}</h3>
                    {client.role === UserRole.ADMIN && <Badge color="bg-slate-900 text-white text-[8px]">ADM</Badge>}
                  </div>
                  <p className="text-xs text-slate-400 font-medium flex items-center gap-1 truncate mb-3">
                    <Mail size={12} /> {client.email}
                  </p>
                  
                  <div className="space-y-2">
                     <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <Phone size={12} className="text-orange-500" /> {client.phone || 'Sem contato'}
                     </div>
                     <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <Car size={12} className="text-orange-500" /> {client.vehicle?.model || 'Sem veículo'} • {client.vehicle?.plate || 'S/P'}
                     </div>
                  </div>
               </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
               <div className="flex flex-col">
                  <span className="text-[9px] font-black text-slate-300 uppercase">EcoPontos</span>
                  <span className="text-sm font-black text-orange-600">{client.points} <span className="text-[10px] opacity-50">PTS</span></span>
               </div>
               <button 
                onClick={() => handleDeleteClick(client.id)}
                className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
               >
                 <Trash2 size={16} />
               </button>
            </div>
          </Card>
        ))}

        {filteredClients.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4">
             <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-slate-300">
                <Search size={32} />
             </div>
             <p className="text-slate-400 font-bold">Nenhum cliente encontrado para sua busca.</p>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
           <Card className="max-w-md w-full p-8 shadow-2xl animate-in zoom-in-95 duration-300 text-center">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
                 <AlertTriangle size={40} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Excluir Cliente?</h2>
              <p className="text-slate-500 font-medium mb-8">Esta ação removerá todos os dados e histórico do cliente. Esta operação não pode ser desfeita.</p>
              
              <div className="flex gap-4">
                 <Button variant="outline" className="flex-1" onClick={() => setConfirmDelete(null)}>
                    <X size={18} /> Manter
                 </Button>
                 <Button variant="danger" className="flex-1" onClick={executeDelete}>
                    <Check size={18} /> Sim, Excluir
                 </Button>
              </div>
           </Card>
        </div>
      )}
    </div>
  );
};

export default AdminClients;
