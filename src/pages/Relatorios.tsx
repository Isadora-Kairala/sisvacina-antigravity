import React, { useState } from 'react';
import { BarChart3, Download, CheckCircle2, Clock, AlertTriangle, Syringe, CalendarDays, UserX, AlertCircle, PackageX, PackageCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Relatorios = () => {
  const [gerado, setGerado] = useState(false);
  const [periodo, setPeriodo] = useState(new Date(Date.now() - 86400000).toISOString().split('T')[0]); // Padrão: dia anterior
  const { user } = useAuth();

  const handleGerar = (e: React.FormEvent) => {
    e.preventDefault();
    setGerado(true);
  };

  const RelatorioItem = ({ titulo, paciente, icon, colorClass, subtitle }: {titulo: string, paciente: string, icon: any, colorClass: string, subtitle?: string}) => (
    <div className="p-3 bg-white border border-slate-300 rounded-lg flex flex-col justify-center">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className={`p-1.5 rounded-full ${colorClass}`}>{icon}</div>
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{titulo}</span>
        </div>
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900">{paciente}</p>
        {subtitle && <p className="text-[10px] text-slate-500 mt-1">{subtitle}</p>}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Relatórios Gerenciais</h1>
        <p className="text-slate-600 text-xs font-mono">Consolidação de Dados Epidemiológicos e Controle de Insumos</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-300 p-6">
        <form onSubmit={handleGerar} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Período de Extração</label>
            <div className="relative">
              <input type="date" value={periodo} onChange={(e) => setPeriodo(e.target.value)} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 pl-10" />
              <CalendarDays size={16} className="absolute left-3 top-2.5 text-slate-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Abrangência</label>
            <select className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 uppercase">
              <option value="todas">Todas as Unidades</option>
              <option value="upa">UPA Anita</option>
              <option value="infantil">Hospital Infantil</option>
            </select>
          </div>
          <div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors shadow-lg flex items-center justify-center h-[38px]">
              <BarChart3 size={16} className="mr-2" /> Gerar Dados
            </button>
          </div>
        </form>
      </div>

      {gerado && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Relatório de Vacinas */}
            <div className="bg-white border border-slate-300 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center">
                  <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                  Indicadores Vacinais
                </h2>
                <button className="text-xs bg-slate-700 hover:bg-slate-200 px-3 py-1.5 rounded flex items-center text-slate-700">
                  <Download size={14} className="mr-1" /> PDF
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <RelatorioItem 
                  titulo="GER-11: Completas" paciente="João Silva" subtitle="Esquema finalizado" 
                  icon={<CheckCircle2 size={12} className="text-green-500" />} colorClass="bg-green-500/10 border border-green-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-12: Vacina Hoje" paciente="Maria Souza" subtitle="Dose D+3 Prevista" 
                  icon={<Clock size={12} className="text-blue-500" />} colorClass="bg-blue-500/10 border border-blue-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-13: Atrasada" paciente="Carlos Lima" subtitle="Dose D+7 Atrasada" 
                  icon={<AlertTriangle size={12} className="text-amber-500" />} colorClass="bg-amber-500/10 border border-amber-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-14: Abandono" paciente="Pedro Santos" subtitle=">14 dias de atraso na D+3" 
                  icon={<UserX size={12} className="text-red-500" />} colorClass="bg-red-500/10 border border-red-500/20" 
                />
              </div>
            </div>

            {/* Relatório de Soros */}
            <div className="bg-white border border-slate-300 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center">
                  <span className="w-2 h-2 rounded-full bg-amber-500 mr-2"></span>
                  Indicadores de Soro
                </h2>
                <button className="text-xs bg-slate-700 hover:bg-slate-200 px-3 py-1.5 rounded flex items-center text-slate-700">
                  <Download size={14} className="mr-1" /> PDF
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <RelatorioItem 
                  titulo="GER-15: Aplicados" paciente="João Silva" subtitle="Soro 5 ampolas aplicado" 
                  icon={<Syringe size={12} className="text-green-500" />} colorClass="bg-green-500/10 border border-green-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-16: Soro Hoje" paciente="Maria Souza" subtitle="Previsão aplicação hoje" 
                  icon={<Clock size={12} className="text-blue-500" />} colorClass="bg-blue-500/10 border border-blue-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-17: Atrasado" paciente="Carlos Lima" subtitle="Não compareceu para aplicação" 
                  icon={<AlertTriangle size={12} className="text-amber-500" />} colorClass="bg-amber-500/10 border border-amber-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-18: Ñ Entregue" paciente="Ana Costa" subtitle="Solicitado, falta entregar" 
                  icon={<PackageX size={12} className="text-red-500" />} colorClass="bg-red-500/10 border border-red-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-19: Ñ Aplicado" paciente="Bruno Alves" subtitle="Entregue na unidade, pendente" 
                  icon={<PackageCheck size={12} className="text-orange-500" />} colorClass="bg-orange-500/10 border border-orange-500/20" 
                />
                <RelatorioItem 
                  titulo="GER-20: Abandono" paciente="Fernanda Rocha" subtitle="Soro devolvido por abandono" 
                  icon={<UserX size={12} className="text-red-500" />} colorClass="bg-red-500/10 border border-red-500/20" 
                />
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Relatorios;
