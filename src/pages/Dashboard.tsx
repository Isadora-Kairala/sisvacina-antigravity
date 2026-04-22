import { Users, AlertTriangle, Syringe, FileCheck, RefreshCw, CheckCircle2, Activity } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { formulatiosMock } from '../data/mock';

const Dashboard = () => {
  const stats = [
    { name: 'Casos Mês', value: '142', color: 'blue' },
    { name: 'Soro Aguardando', value: '08', color: 'amber' },
    { name: 'Esquemas Atrasados', value: '03', color: 'red' },
    { name: 'Finalizados', value: '120', color: 'green' },
  ];

  const getColorClass = (color: string, type: 'border' | 'text' | 'bg') => {
    const map: Record<string, any> = {
      blue: { border: 'border-t-blue-500', text: 'text-blue-600', bg: 'bg-blue-500/10' },
      amber: { border: 'border-t-amber-500', text: 'text-amber-600', bg: 'bg-amber-500/10' },
      red: { border: 'border-t-red-500', text: 'text-red-600', bg: 'bg-red-500/10' },
      green: { border: 'border-t-green-500', text: 'text-green-600', bg: 'bg-green-500/10' },
    };
    return map[color][type];
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Painel de Monitoramento</h1>
          <p className="text-slate-600 text-xs font-mono">Visão Geral Gerencial</p>
        </div>
        
        {/* Painel de Integração Externa */}
        <div className="bg-white border border-slate-300 rounded-md p-3 flex items-center space-x-4 shadow-lg">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-600 uppercase tracking-wider font-bold mb-1 flex items-center">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 shadow-[0_0_5px_rgba(22,163,74,0.8)]"></span>
              Integração SINAN Net
            </span>
            <span className="text-xs font-mono text-slate-700">Última sync: Hoje 08:30 (12 regs)</span>
          </div>
          <button className="flex items-center space-x-1.5 bg-white border border-slate-300 hover:border-blue-500 hover:text-blue-600 px-3 py-1.5 rounded text-xs uppercase font-bold transition-all text-slate-700">
            <RefreshCw size={12} />
            <span>Forçar Sync</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`bg-white rounded-md shadow-lg border border-slate-300 border-t-2 ${getColorClass(stat.color, 'border')} p-5 hover:-translate-y-1 transition-transform relative overflow-hidden group`}>
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full ${getColorClass(stat.color, 'bg')} blur-2xl group-hover:bg-opacity-50 transition-all`}></div>
            <p className="text-xs font-bold text-slate-600 uppercase tracking-wider">{stat.name}</p>
            <div className="mt-2 flex items-baseline">
              <p className={`text-4xl font-mono font-light ${getColorClass(stat.color, 'text')} drop-shadow-[0_0_8px_currentColor]`}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden mt-8">
        <div className="px-5 py-4 border-b border-slate-300 flex items-center justify-between bg-white/50">
          <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center">
            <Activity size={14} className="text-blue-500 mr-2" />
            Atendimentos Recentes
          </h2>
          <button className="text-[10px] uppercase font-bold tracking-wider text-blue-600 hover:text-blue-700">Ver Histórico Completo</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 font-medium">Identificador (MCV)</th>
                <th className="px-5 py-3 font-medium">Data</th>
                <th className="px-5 py-3 font-medium">Tipo de Exposição</th>
                <th className="px-5 py-3 font-medium">Animal</th>
                <th className="px-5 py-3 font-medium">Status Atual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {formulatiosMock.map((form) => (
                <tr key={form.id} className="hover:bg-blue-50 transition-colors group">
                  <td className="px-5 py-3 font-mono text-xs font-medium text-slate-900">{form.id}</td>
                  <td className="px-5 py-3 text-xs font-mono">{form.dataAtendimento}</td>
                  <td className="px-5 py-3 text-xs">{form.tipoExposicao}</td>
                  <td className="px-5 py-3 text-xs">{form.animal}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={form.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
