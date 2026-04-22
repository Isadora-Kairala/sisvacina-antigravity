import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Search, Syringe, Save, CheckCircle2, FilePlus, ArrowLeft } from 'lucide-react';
import { sorosMock } from '../data/mock';

const SolicitacaoSoro = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [view, setView] = useState<'list' | 'form'>('list');

  const [formData, setFormData] = useState({
    mcv: '',
    paciente: '',
    tipoExposicao: '',
    peso: '',
    quantidadeAmpolas: '',
    dataSolicitacao: new Date().toISOString().split('T')[0],
    unidade: user?.unidade || 'UPA Anita',
  });

  const [saveSuccess, setSaveSuccess] = useState(false);
  const meusSoros = sorosMock.filter(s => s.unidade === user?.unidade || s.unidade === 'UPA Anita');

  useEffect(() => {
    // ENF-07: Integração automática (vindo do SINAN via navigate state)
    if (location.state && location.state.mcv) {
      setFormData({
        ...formData,
        mcv: location.state.mcv,
        paciente: location.state.paciente || 'João da Silva',
        tipoExposicao: 'Mordedura', // Mockado para fluxo
        peso: '70',
        quantidadeAmpolas: '5'
      });
      setView('form');
    }
  }, [location]);

  const handleBuscarPaciente = () => {
    // ENF-08: Buscar independente por MCV
    if (formData.mcv === '000123') {
      setFormData({
        ...formData,
        paciente: 'João da Silva',
        tipoExposicao: 'Mordedura Grave',
        peso: '70',
        quantidadeAmpolas: '5',
      });
    } else {
      setFormData({ ...formData, paciente: 'Paciente não encontrado no SINAN', peso: '', quantidadeAmpolas: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setView('list');
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {view === 'list' && (
        <>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Solicitações de Soro</h1>
              <p className="text-slate-600 text-xs font-mono">{user?.unidade || 'UPA Anita'} - Meus Pedidos</p>
            </div>
            <button onClick={() => { setFormData({...formData, mcv: '', paciente: '', peso: '', quantidadeAmpolas: ''}); setView('form'); }} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
              <FilePlus size={16} />
              <span>Nova Solicitação de Soro</span>
            </button>
          </div>

          <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3 font-medium">MCV</th>
                    <th className="px-5 py-3 font-medium">Paciente</th>
                    <th className="px-5 py-3 font-medium">Dose Calculada</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {meusSoros.map(s => (
                    <tr key={s.id} className="hover:bg-blue-50 transition-colors group cursor-pointer">
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{s.mcv}</td>
                      <td className="px-5 py-3 text-sm font-medium text-slate-900">{s.paciente}</td>
                      <td className="px-5 py-3 text-xs font-bold text-slate-700">{s.doseCalculada}</td>
                      <td className="px-5 py-3">
                        <span className={`px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider ${
                          s.status === 'solicitado' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 
                          s.status === 'pendente' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 
                          'bg-blue-500/10 text-blue-600 border-blue-500/20'}`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {/* Mock for display requirements */}
                  <tr className="hover:bg-blue-50 transition-colors group cursor-pointer">
                    <td className="px-5 py-3 font-mono text-xs text-slate-600">000123</td>
                    <td className="px-5 py-3 text-sm font-medium text-slate-900">João da Silva</td>
                    <td className="px-5 py-3 text-xs font-bold text-slate-700">5 Ampolas</td>
                    <td className="px-5 py-3"><span className="px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider bg-amber-500/10 text-amber-600 border-amber-500/20">Solicitado</span></td>
                  </tr>
                  <tr className="hover:bg-blue-50 transition-colors group cursor-pointer">
                    <td className="px-5 py-3 font-mono text-xs text-slate-600">000456</td>
                    <td className="px-5 py-3 text-sm font-medium text-slate-900">Carlos Mendes</td>
                    <td className="px-5 py-3 text-xs font-bold text-slate-700">3 Ampolas</td>
                    <td className="px-5 py-3"><span className="px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider bg-red-500/10 text-red-600 border-red-500/20">Pendente</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {view === 'form' && (
        <div className="max-w-4xl space-y-6">
          <div className="flex items-center space-x-4">
            <button type="button" onClick={() => setView('list')} className="p-2 bg-white text-slate-600 hover:text-white rounded-full border border-slate-300">
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Solicitação de Soro</h1>
              <p className="text-slate-600 text-xs font-mono">Requerente: {user?.nome || 'Enfermeiro'} - {user?.unidade}</p>
            </div>
          </div>

          {saveSuccess && (
            <div className="bg-green-500/10 border border-green-500/50 rounded-md p-4 flex items-start space-x-3">
              <CheckCircle2 className="text-green-500 mt-0.5 flex-shrink-0" size={20} />
              <div>
                <p className="text-sm font-bold text-green-600">Solicitação enviada com sucesso!</p>
                <p className="text-xs text-green-700 mt-1">O pedido foi encaminhado para a câmara fria (Gerente).</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white border border-slate-300 rounded-xl p-6 space-y-6 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2">Vínculo SINAN</h3>
            
            <div className="flex space-x-4 items-end">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Buscar por MCV</label>
                <div className="relative">
                  <input type="text" value={formData.mcv} onChange={(e) => setFormData({...formData, mcv: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono pl-10" placeholder="ex: 000123" />
                  <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
                </div>
              </div>
              <button type="button" onClick={handleBuscarPaciente} className="px-4 py-2 bg-slate-700 hover:bg-slate-200 text-white rounded text-sm font-semibold transition-colors">
                Buscar Dados
              </button>
            </div>

            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 pt-4">Dados da Solicitação</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome do Paciente</label>
                <input type="text" value={formData.paciente} disabled className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-600 disabled:opacity-70" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Tipo de Exposição</label>
                <input type="text" value={formData.tipoExposicao} onChange={(e) => setFormData({...formData, tipoExposicao: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Peso do Paciente (kg)</label>
                <input type="number" value={formData.peso} onChange={(e) => setFormData({...formData, peso: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono" placeholder="Ex: 70" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Quantidade Indicada (Ampolas)</label>
                <div className="relative">
                  <input type="number" value={formData.quantidadeAmpolas} onChange={(e) => setFormData({...formData, quantidadeAmpolas: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono pl-10" placeholder="Ex: 5" />
                  <Syringe size={16} className="absolute left-3 top-2.5 text-slate-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Data da Solicitação</label>
                <input type="date" value={formData.dataSolicitacao} disabled className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-600 disabled:opacity-70" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Unidade Solicitante</label>
                <input type="text" value={formData.unidade} disabled className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-600 disabled:opacity-70" />
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-slate-300">
              <button type="submit" disabled={!formData.paciente} className="px-6 py-2 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white rounded-md text-sm font-semibold transition-colors flex items-center space-x-2 shadow-[0_0_15px_rgba(217,119,6,0.3)]">
                <Syringe size={16} /> <span>Enviar Solicitação ao Gerente</span>
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

export default SolicitacaoSoro;
