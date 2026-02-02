
import React, { useState, useMemo } from 'react';
import { Card, Button, Badge } from '../../components/UI';
import { Download, Filter, TrendingUp, Calendar, DollarSign, FileText, FileSpreadsheet, Loader2, CheckCircle, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Appointment, AppointmentStatus, Service } from '../../types';
import { MOCK_SERVICES } from '../../data/mockData';

interface FinanceViewProps {
  appointments: Appointment[];
}

const COLORS = ['#f97316', '#1e293b', '#475569', '#94a3b8', '#cbd5e1'];

const FinanceView: React.FC<FinanceViewProps> = ({ appointments }) => {
  const [exporting, setExporting] = useState<'pdf' | 'excel' | 'csv' | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // 1. Cálculos Reais e Dinâmicos
  const stats = useMemo(() => {
    const completed = appointments.filter(a => a.status === AppointmentStatus.COMPLETED);
    const total = completed.reduce((sum, a) => sum + a.totalValue, 0);
    const count = completed.length;
    const ticketMedio = count > 0 ? total / count : 0;
    
    // Agrupamento para Gráfico de Pizza (Por Serviço)
    const categoryMap: Record<string, number> = {};
    completed.forEach(a => {
      const service = MOCK_SERVICES.find(s => s.id === a.serviceId);
      const name = service ? service.name : 'Outros';
      categoryMap[name] = (categoryMap[name] || 0) + a.totalValue;
    });
    
    const pieData = Object.keys(categoryMap).map(name => ({
      name,
      value: categoryMap[name]
    }));

    // Agrupamento para Gráfico de Linha (Últimos 7 dias ou dias da semana)
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const revenueByDay: Record<string, number> = { 'Dom': 0, 'Seg': 0, 'Ter': 0, 'Qua': 0, 'Qui': 0, 'Sex': 0, 'Sáb': 0 };
    
    completed.forEach(a => {
      const date = new Date(a.date);
      const dayName = days[date.getUTCDay()];
      revenueByDay[dayName] += a.totalValue;
    });

    const dailyData = days.map(d => ({ day: d, revenue: revenueByDay[d] }));

    return { total, count, ticketMedio, pieData, dailyData, completedTransactions: completed };
  }, [appointments]);

  const handleExport = (type: 'pdf' | 'excel' | 'csv') => {
    setExporting(type);
    
    setTimeout(() => {
      if (type === 'csv' || type === 'excel') {
        try {
          const headers = ["Data", "Servico", "Valor (R$)", "Status"];
          const rows = stats.completedTransactions.map(tx => [
            tx.date,
            MOCK_SERVICES.find(s => s.id === tx.serviceId)?.name || 'Serviço',
            tx.totalValue.toFixed(2).replace('.', ','),
            tx.status
          ]);

          const csvRows = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(",")).join("\r\n");
          const blob = new Blob(["\uFEFF" + csvRows], { type: 'text/csv;charset=utf-8;' });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", `EcoAction_Financeiro_${new Date().toISOString().split('T')[0]}.${type === 'excel' ? 'xls' : 'csv'}`);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
          
          setExporting(null);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
        } catch (error) {
          setExporting(null);
          alert("Erro ao exportar.");
        }
      } else {
        window.print();
        setExporting(null);
      }
    }, 800);
  };

  return (
    <div className="p-6 md:p-8 space-y-8 bg-[#F8FAFC] min-h-screen pb-32 animate-in fade-in duration-500 print:p-10 print:bg-white">
      {showSuccess && (
        <div className="fixed top-6 right-6 z-[100] bg-white shadow-2xl rounded-2xl p-4 flex items-center gap-3 border border-green-100 animate-in slide-in-from-right-10 print:hidden">
           <div className="bg-green-100 p-2 rounded-full text-green-600"><CheckCircle size={20} /></div>
           <div>
              <p className="font-black text-sm text-slate-900">Relatório Gerado!</p>
              <p className="text-xs text-slate-500 font-medium">Dados sincronizados com sucesso.</p>
           </div>
        </div>
      )}

      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:hidden">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <div className="w-2 h-2 bg-green-500 rounded-full"></div>
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">DADOS EM TEMPO REAL</p>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Fluxo Financeiro</h1>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <div className="flex gap-2 flex-1 md:flex-none">
            <button 
              onClick={() => handleExport('pdf')}
              className="flex-1 md:flex-none bg-white border border-slate-200 px-4 py-3 rounded-2xl text-[10px] font-black text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <FileText size={16} /> PDF
            </button>
            <button 
              onClick={() => handleExport('csv')}
              disabled={!!exporting}
              className="flex-1 md:flex-none bg-slate-900 text-white px-5 py-3 rounded-2xl text-[10px] font-black shadow-lg shadow-slate-900/20 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              {exporting ? <Loader2 size={16} className="animate-spin text-orange-500" /> : <Download size={16} className="text-orange-500" />} EXPORTAR CSV
            </button>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <DollarSign size={80} />
            </div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">FATURAMENTO TOTAL</p>
            <h2 className="text-4xl font-black text-slate-900">R$ {stats.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
            <div className="flex items-center gap-2 mt-3">
               <Badge color="bg-green-100 text-green-700">Sincronizado</Badge>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{stats.count} serviços realizados</span>
            </div>
        </Card>
        
        <Card className="p-6">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">TICKET MÉDIO</p>
            <h2 className="text-4xl font-black text-slate-900">R$ {stats.ticketMedio.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
            <p className="text-xs text-slate-400 font-medium mt-3">Média baseada em agendamentos concluídos.</p>
        </Card>

        <Card className="p-6 bg-orange-500 text-white border-none shadow-xl shadow-orange-500/20">
            <p className="text-orange-100 text-[10px] font-black uppercase tracking-widest mb-1">META MENSAL</p>
            <h2 className="text-4xl font-black">R$ 15.000</h2>
            <div className="mt-4 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: `${Math.min((stats.total / 15000) * 100, 100)}%` }}></div>
            </div>
            <p className="text-[10px] font-bold mt-2 opacity-80 uppercase tracking-widest">{( (stats.total / 15000) * 100 ).toFixed(1)}% Alcançado</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Revenue Chart */}
        <Card className="p-6 md:p-8">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-2">
               <Calendar size={20} className="text-orange-500" /> Receita Semanal Real
            </h3>
            <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.dailyData}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                     <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 800, fill: '#94a3b8'}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 800, fill: '#94a3b8'}} tickFormatter={(v) => `R$${v}`} />
                     <Tooltip 
                        contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px -10px rgb(0 0 0 / 0.1)'}}
                        itemStyle={{fontWeight: 900, fontSize: '12px'}}
                     />
                     <Line type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={4} dot={{r: 5, fill: '#f97316', strokeWidth: 2, stroke: '#fff'}} />
                  </LineChart>
               </ResponsiveContainer>
            </div>
        </Card>

        {/* Distribution Pie Chart */}
        <Card className="p-6 md:p-8">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-2">
               <PieChartIcon size={20} className="text-orange-500" /> Mix de Serviços
            </h3>
            {stats.pieData.length > 0 ? (
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={stats.pieData} innerRadius={60} outerRadius={90} paddingAngle={8} dataKey="value" stroke="none">
                                {stats.pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                            </Pie>
                            <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{fontSize: '10px', fontWeight: 700, textTransform: 'uppercase'}} />
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="h-72 flex flex-col items-center justify-center text-slate-300">
                    <PieChartIcon size={48} className="mb-2 opacity-20" />
                    <p className="font-bold">Aguardando conclusões...</p>
                </div>
            )}
        </Card>
      </div>

      {/* Transaction List */}
      <Card className="p-6 md:p-8 overflow-hidden">
        <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-slate-900">Histórico de Concluídos</h3>
            <Badge color="bg-slate-100 text-slate-600">{stats.completedTransactions.length} Registros</Badge>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-black uppercase tracking-widest text-[10px]">
                        <th className="pb-4">Data</th>
                        <th className="pb-4">Serviço</th>
                        <th className="pb-4">Valor</th>
                        <th className="pb-4 text-right">ID</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {stats.completedTransactions.slice().reverse().map((tx, i) => (
                        <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 text-slate-500 font-bold">{new Date(tx.date).toLocaleDateString('pt-BR')}</td>
                            <td className="py-4 font-black text-slate-900">
                                {MOCK_SERVICES.find(s => s.id === tx.serviceId)?.name || 'Serviço'}
                            </td>
                            <td className="py-4 text-orange-600 font-black">R$ {tx.totalValue.toFixed(2)}</td>
                            <td className="py-4 text-right text-[10px] font-black text-slate-300 uppercase">#{tx.id.slice(-6)}</td>
                        </tr>
                    ))}
                    {stats.completedTransactions.length === 0 && (
                        <tr>
                            <td colSpan={4} className="py-20 text-center text-slate-400 font-bold">Nenhum serviço concluído ainda.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </Card>
    </div>
  );
};

export default FinanceView;
