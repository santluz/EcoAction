
import React, { useState, useEffect } from 'react';
import { User, UserRole, Appointment, AppointmentStatus, Service } from './types';
import { MOCK_USER_CLIENT, MOCK_USER_ADMIN, MOCK_APPOINTMENTS, MOCK_SERVICES } from './data/mockData';
import LoginView from './views/Login';
import RegisterView from './views/Register';
import ClientHome from './views/client/Home';
import BookingView from './views/client/Booking';
import LoyaltyView from './views/client/Loyalty';
import AdminDashboard from './views/admin/Dashboard';
import FinanceView from './views/admin/Finance';
import AdminAppointments from './views/admin/Appointments';
import AdminServices from './views/admin/Services';
import AdminClients from './views/admin/Clients';
import { BottomNav, AdminBottomNav } from './components/Layout';
import { Input, Button, Badge } from './components/UI';
import { Star, Edit2, Check, X, LogOut, User as UserIcon, Lock, CarFront } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [usersList, setUsersList] = useState<User[]>([
    { ...MOCK_USER_CLIENT, email: 'cliente@email.com' },
    MOCK_USER_ADMIN
  ]);
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES);
  
  const [lastRegisteredEmail, setLastRegisteredEmail] = useState<string | undefined>();
  const [view, setView] = useState<string>('/login');
  const [isLoading, setIsLoading] = useState(true);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isAdminAuthRequired, setIsAdminAuthRequired] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (email: string, password?: string) => {
    const normalizedEmail = email.toLowerCase().trim();
    
    if (normalizedEmail === 'leo_admin' || normalizedEmail === 'leo_admin@ecoaction.com') {
      if (password === '123456') {
        const adminUser = { ...MOCK_USER_ADMIN, name: 'Leonardo Admin', email: 'leo_admin@ecoaction.com' };
        setUser(adminUser);
        setView('/admin');
        setIsAdminAuthRequired(false);
      } else {
        alert('Senha administrativa incorreta!');
      }
      return;
    }

    const foundUser = usersList.find(u => u.email.toLowerCase() === normalizedEmail);
    if (foundUser) {
      setUser(foundUser);
      setView('/home');
    } else {
      setUser({ ...MOCK_USER_CLIENT, email: normalizedEmail });
      setView('/home');
    }
  };

  const handleRegister = (data: any) => {
    const newUser: User = {
      id: `u-${Date.now()}`,
      name: data.name,
      email: data.email.toLowerCase().trim(),
      phone: data.phone,
      role: UserRole.CLIENT,
      points: 100, 
      vehicle: {
        plate: data.plate.toUpperCase(),
        model: data.model,
        year: data.year
      }
    };
    
    setUsersList(prev => [...prev, newUser]);
    setLastRegisteredEmail(newUser.email);
    setUser(newUser);
    setView('/home');
  };

  const handleDeleteClient = (id: string) => {
    setUsersList(prev => prev.filter(u => u.id !== id));
  };

  const handleAddAppointment = (appt: Omit<Appointment, 'id'>) => {
    const newAppt: Appointment = {
      ...appt,
      id: `a-${Date.now()}`
    };
    setAppointments(prev => [...prev, newAppt]);
  };

  const handleUpdateAppointment = (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const handleUpdateProfile = (updatedData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);
      setUsersList(prev => prev.map(u => u.id === user.id ? updatedUser : u));
      setIsEditingProfile(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('/login');
    setIsEditingProfile(false);
    setIsAdminAuthRequired(false);
  };

  const requestAdminAccess = () => {
    setIsAdminAuthRequired(true);
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-[#0f172a] flex flex-col items-center justify-center text-white overflow-hidden">
        <div className="relative mb-12 flex flex-col items-center">
           <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full animate-pulse"></div>
           <div className="bg-slate-800 p-8 rounded-[3rem] shadow-2xl relative z-10 border border-orange-500/20 group">
              <CarFront size={80} className="text-orange-500 animate-bounce" />
           </div>
        </div>
        <div className="flex flex-col items-center relative z-10">
          <h1 className="text-4xl font-black tracking-[0.2em] uppercase text-center px-4 bg-gradient-to-r from-orange-400 to-yellow-600 bg-clip-text text-transparent animate-in slide-in-from-bottom duration-1000">
            EcoAction
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-transparent mt-4 rounded-full"></div>
        </div>
        <p className="mt-12 text-slate-500 text-[10px] font-black tracking-[0.4em] uppercase animate-pulse">Estética Automotiva de Elite</p>
      </div>
    );
  }

  if (isAdminAuthRequired) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
           <div className="flex flex-col items-center text-center mb-8">
              <div className="w-20 h-20 mb-4 bg-slate-900 rounded-3xl flex items-center justify-center shadow-xl">
                 <CarFront size={40} className="text-orange-500" />
              </div>
              <h2 className="text-2xl font-black text-slate-900">Portal Admin</h2>
              <p className="text-slate-500 text-sm mt-2">Área restrita para gestão.</p>
           </div>
           <form onSubmit={(e) => {
             e.preventDefault();
             const formData = new FormData(e.currentTarget);
             handleLogin(formData.get('user') as string, formData.get('pass') as string);
           }} className="space-y-4">
              <Input name="user" label="Usuário" defaultValue="leo_admin" onChange={() => {}} required />
              <Input name="pass" label="Senha" type="password" placeholder="••••••" onChange={() => {}} required />
              <div className="flex gap-3 pt-4">
                 <Button variant="outline" className="flex-1" onClick={() => setIsAdminAuthRequired(false)}>Cancelar</Button>
                 <Button type="submit" className="flex-1 bg-slate-900">Entrar</Button>
              </div>
           </form>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (!user) {
      if (view === '/register') return <RegisterView onRegister={handleRegister} onGoLogin={() => setView('/login')} />;
      const regUser = usersList.find(u => u.email === lastRegisteredEmail);
      return (
        <LoginView 
          onLogin={handleLogin} 
          onGoRegister={() => setView('/register')} 
          registeredEmail={lastRegisteredEmail} 
          registeredName={regUser?.name}
        />
      );
    }

    if (user.role === UserRole.ADMIN) {
      switch (view) {
        case '/admin': return <AdminDashboard clients={usersList} appointments={appointments} services={services} />;
        case '/admin/clients': return <AdminClients clients={usersList} onDeleteClient={handleDeleteClient} currentUser={user} />;
        case '/admin/finance': return <FinanceView appointments={appointments} />;
        case '/admin/appointments': return <AdminAppointments appointments={appointments} onUpdateStatus={handleUpdateAppointment} services={services} clients={usersList} />;
        case '/admin/services': return <AdminServices services={services} setServices={setServices} />;
        default: return <AdminDashboard clients={usersList} appointments={appointments} services={services} />;
      }
    } else {
      switch (view) {
        case '/home': return <ClientHome user={user} onNavigate={setView} services={services} appointments={appointments} />;
        case '/booking': return <BookingView onNavigate={setView} services={services} onAddAppointment={handleAddAppointment} userId={user.id} />;
        case '/loyalty': return <LoyaltyView user={user} />;
        case '/profile': return (
          <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-black text-slate-900">Meu Perfil</h1>
              <div className="flex gap-2">
                <button onClick={requestAdminAccess} className="text-[10px] font-black uppercase text-slate-300 hover:text-slate-500 transition-colors mr-2">Painel Admin</button>
                {!isEditingProfile && (
                  <button 
                    onClick={() => setIsEditingProfile(true)} 
                    className="flex items-center gap-2 text-orange-600 bg-orange-50 px-4 py-2 rounded-xl font-bold text-sm transition-all hover:bg-orange-100"
                  >
                    <Edit2 size={16} /> Editar
                  </button>
                )}
              </div>
            </div>

            {isEditingProfile ? (
              <ProfileEditForm user={user} onSave={handleUpdateProfile} onCancel={() => setIsEditingProfile(false)} />
            ) : (
              <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-slate-900 text-orange-500 rounded-3xl flex items-center justify-center font-black text-3xl shadow-lg shadow-slate-900/20 overflow-hidden relative">
                    <CarFront className="absolute opacity-10 scale-150 rotate-12" size={80} />
                    <span className="relative z-10">{user.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-black text-slate-900 leading-tight">{user.name}</h2>
                    <p className="text-slate-400 font-medium">{user.email}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge color="bg-orange-100 text-orange-700">Cliente Premium</Badge>
                      <Badge color="bg-slate-100 text-slate-600">ID: {user.id.includes('u-') ? user.id.split('-')[1] : user.id}</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-50">
                  <div className="space-y-6">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <UserIcon size={14} /> Informações de Contato
                    </h3>
                    <div className="space-y-4 bg-slate-50/50 p-4 rounded-2xl">
                      <div className="flex flex-col">
                        <span className="text-slate-400 font-bold uppercase text-[10px]">Telefone / WhatsApp</span>
                        <span className="font-bold text-slate-700">{user.phone || 'Não informado'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      🚘 Veículo Cadastrado
                    </h3>
                    <div className="space-y-4 bg-slate-50/50 p-4 rounded-2xl">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[10px]">Modelo</span>
                          <span className="font-bold text-slate-700">{user.vehicle?.model || 'Não informado'}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-slate-400 font-bold uppercase text-[10px]">Ano</span>
                          <span className="font-bold text-slate-700">{user.vehicle?.year || 'N/A'}</span>
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-slate-400 font-bold uppercase text-[10px]">Placa</span>
                        <span className="font-bold bg-slate-800 text-white self-start px-4 py-1.5 rounded-lg border border-slate-700 shadow-sm mt-1">
                          {user.vehicle?.plate || 'S/ PLACA'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 flex flex-col gap-3">
                   <button 
                     onClick={handleLogout} 
                     className="w-full py-4 bg-red-50 text-red-500 rounded-2xl font-black transition-all hover:bg-red-100 flex items-center justify-center gap-2 group"
                   >
                     <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                     Sair da Conta
                   </button>
                </div>
              </div>
            )}
          </div>
        );
        default: return <ClientHome user={user} onNavigate={setView} services={services} appointments={appointments} />;
      }
    }
  };

  return (
    <div className="min-h-screen pb-24 transition-all duration-300">
      <div className="max-w-5xl mx-auto">
        {renderContent()}
      </div>
      {user?.role === UserRole.CLIENT && <BottomNav currentPath={view} onNavigate={setView} />}
      {user?.role === UserRole.ADMIN && <AdminBottomNav currentPath={view} onNavigate={setView} onLogout={handleLogout} />}
    </div>
  );
};

const ProfileEditForm: React.FC<{ user: User, onSave: (data: Partial<User>) => void, onCancel: () => void }> = ({ user, onSave, onCancel }) => {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [model, setModel] = useState(user.vehicle?.model || '');
  const [plate, setPlate] = useState(user.vehicle?.plate || '');
  const [year, setYear] = useState(user.vehicle?.year || '');

  const formatPhone = (value: string) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, '');
    const phoneNumberLength = phoneNumber.length;
    if (phoneNumberLength <= 2) return `(${phoneNumber}`;
    if (phoneNumberLength <= 7) return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2)}`;
    return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2, 7)}-${phoneNumber.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      phone,
      vehicle: { model, plate, year }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100 space-y-6 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center gap-4 mb-2">
         <div className="bg-slate-900 p-3 rounded-2xl text-orange-500 shadow-lg">
            <Edit2 size={24} />
         </div>
         <div>
            <h2 className="text-2xl font-black text-slate-900">Editar Perfil</h2>
            <p className="text-slate-400 text-sm font-medium">Mantenha seus dados sempre atualizados.</p>
         </div>
      </div>

      <div className="space-y-5">
        <Input label="Nome Completo" value={name} onChange={e => setName(e.target.value)} placeholder="Seu nome completo" />
        <Input label="Telefone / WhatsApp" value={phone} onChange={handlePhoneChange} placeholder="(XX) XXXXX-XXXX" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input label="Modelo do Veículo" value={model} onChange={e => setModel(e.target.value)} placeholder="Ex: Corolla" />
          <Input label="Ano" value={year} onChange={e => setYear(e.target.value)} placeholder="Ex: 2024" />
        </div>
        
        <Input label="Placa" value={plate} onChange={e => setPlate(e.target.value)} placeholder="Placa do veículo" />
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 pt-6">
        <Button variant="outline" className="flex-1 py-4 text-slate-600 border-slate-200" onClick={onCancel}>
          <X size={18} /> Cancelar
        </Button>
        <Button type="submit" className="flex-1 py-4 shadow-xl shadow-orange-500/20">
          <Check size={18} /> Salvar Alterações
        </Button>
      </div>
    </form>
  );
};

export default App;
