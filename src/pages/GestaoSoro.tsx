import React, { useState } from 'react';
import { sorosMock } from '../data/mock';
import { Syringe, AlertCircle, CheckCircle2, Clock, Edit2, PackageCheck, Send } from 'lucide-react';

const GestaoSoro = () => {
  const [soros, setSoros] = useState([
    { id:1, mcv:"000123", paciente:"João Silva", unidade:"UPA Anita", dataSolicitacao:"2025-06-20", doseCalculada:"5 ampolas", status:"solicitado" },
    { id:2, mcv:"000456", paciente:"Maria Souza", unidade:"Hospital Infantil", dataSolicitacao:"2025-06-15", doseCalculada:"4 ampolas", status:"entregue" },
    { id:3, mcv:"000789", paciente:"Carlos Lima", unidade:"UPA Anita", dataSolicitacao:"2025-06-10", doseCalculada:"6 ampolas", status:"aplicado" }
  ]);

  const [view, setView] = useState('list');
  const [selectedSoro, setSelectedSoro] = useState<any>(null);
  
  const [filtroStatus, setFiltroStatus] = useState('');
  const [filtroData, setFiltroData] = useState('');

  const filtered = soros.filter(s => {
    if (filtroStatus && s.status !== filtroStatus) return false;
    if (filtroData && s.dataSolicitacao !== filtroData) return false;
    return true;
  });

  const handleEdit = (soro: any) => {
    setSelectedSoro({...soro});
    setView('edit');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setSoros(soros.map(s => s.id === selectedSoro.id ? selectedSoro : s));
    setView('list');
  };

  const handleMudarStatus = (id: number, novoStatus: string) => {
    setSoros(soros.map(s => s.id === id ? { ...s, status: novoStatus } : s));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {view === 'list' && (
        <>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Gestão de Solicitação de Soro</h1>
            <p className="text-slate-600 text-xs font-mono">Controle de estoque, liberação e aplicação</p>
          </div>

          <div className="flex space-x-4 mb-4">
            <select value={filtroStatus} onChange={(e) => setFiltroStatus(e.target.value)} className="bg-white border border-slate-300 text-slate-900 text-sm rounded-md px-3 py-2">
              <option value="">Todos os Status</option>
              <option value="solicitado">Solicitado</option>
              <option value="entregue">Entregue</option>
              <option value="aplicado">Aplicado</option>
            </select>
            <input type="date" value={filtroData} onChange={(e) => setFiltroData(e.target.value)} className="bg-white border border-slate-300 text-slate-900 text-sm rounded-md px-3 py-2" />
          </div>

          <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3 font-medium">Paciente</th>
                    <th className="px-5 py-3 font-medium">MCV</th>
                    <th className="px-5 py-3 font-medium">Unidade</th>
                    <th className="px-5 py-3 font-medium">Data</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {filtered.map(s => (
                    <tr key={s.id} className="hover:bg-blue-50 transition-colors group">
                      <td className="px-5 py-3 text-sm font-medium text-slate-900">{s.paciente}</td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{s.mcv}</td>
                      <td className="px-5 py-3 text-xs text-slate-600">{s.unidade}</td>
                      <td className="px-5 py-3 text-xs font-mono text-slate-600">{s.dataSolicitacao}</td>
                      <td className="px-5 py-3">
                        <span className={`flex items-center w-fit px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider ${
                          s.status === 'aplicado' ? 'bg-green-500/10 text-green-600 border-green-500/20' :
                          s.status === 'entregue' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' :
                          'bg-amber-500/10 text-amber-600 border-amber-500/20'
                        }`}>
                          {s.status === 'aplicado' ? <CheckCircle2 size={12} className="mr-1"/> : 
                           s.status === 'entregue' ? <PackageCheck size={12} className="mr-1"/> : 
                           <AlertCircle size={12} className="mr-1"/>}
                          {s.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
                        <button onClick={() => handleEdit(s)} className="text-slate-600 hover:text-white px-2 py-1 text-xs font-semibold rounded bg-slate-700/50 border border-slate-300">Editar</button>
                        {s.status === 'solicitado' && <button onClick={() => handleMudarStatus(s.id, 'entregue')} className="text-blue-600 hover:text-blue-700 px-2 py-1 text-xs font-semibold rounded bg-blue-500/10 border border-blue-500/20">Registrar Entrega</button>}
                        {s.status === 'entregue' && <button onClick={() => handleMudarStatus(s.id, 'aplicado')} className="text-green-600 hover:text-green-700 px-2 py-1 text-xs font-semibold rounded bg-green-500/10 border border-green-500/20">Finalizar (Aplicado)</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {view === 'edit' && selectedSoro && (
        <form onSubmit={handleSaveEdit} className="max-w-3xl space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">
              Editar Solicitação: {selectedSoro.paciente}
            </h1>
            <button type="button" onClick={() => setView('list')} className="text-slate-600 hover:text-white text-sm font-semibold">Voltar</button>
          </div>

          <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Quantidade de Soro (Dose Calculada)</label>
                <div className="relative">
                  <input type="text" value={selectedSoro.doseCalculada} onChange={(e) => setSelectedSoro({...selectedSoro, doseCalculada: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono pl-10" />
                  <Syringe size={16} className="absolute left-3 top-2.5 text-slate-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Unidade</label>
                <input type="text" value={selectedSoro.unidade} disabled className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-600 disabled:opacity-50" />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-sm font-semibold transition-colors flex items-center space-x-2">
                <Send size={16} /> <span>Salvar Edição</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default GestaoSoro;
