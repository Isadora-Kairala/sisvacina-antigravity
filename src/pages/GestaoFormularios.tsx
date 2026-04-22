import React, { useState } from 'react';
import { formulatiosMock } from '../data/mock';
import { FileText, CheckCircle2, Clock, AlertCircle, Edit2, XCircle, Search, Save } from 'lucide-react';

const GestaoFormularios = () => {
  const [formularios, setFormularios] = useState(formulatiosMock);
  const [view, setView] = useState('list'); // 'list' | 'edit'
  const [selectedForm, setSelectedForm] = useState<any>(null);
  
  const [filtroStatus, setFiltroStatus] = useState('');
  const [filtroUnidade, setFiltroUnidade] = useState('');
  
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelMotivo, setCancelMotivo] = useState('');

  const filtered = formularios.filter(f => {
    if (filtroStatus && f.status !== filtroStatus) return false;
    if (filtroUnidade && f.unidade !== filtroUnidade) return false;
    return true;
  });

  const handleEdit = (form: any) => {
    setSelectedForm({...form});
    setView('edit');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormularios(formularios.map(f => f.id === selectedForm.id ? selectedForm : f));
    setView('list');
  };

  const handleFinalizar = (id: number) => {
    setFormularios(formularios.map(f => f.id === id ? { ...f, status: 'finalizado' } : f));
  };

  const openCancelModal = (form: any) => {
    setSelectedForm(form);
    setCancelMotivo('');
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    if (!cancelMotivo.trim()) return;
    setFormularios(formularios.map(f => f.id === selectedForm.id ? { ...f, status: 'enviado' } : f));
    setShowCancelModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {view === 'list' && (
        <>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Gestão de Formulários SINAN</h1>
            <p className="text-slate-600 text-xs font-mono">Revisão e acompanhamento epidemiológico</p>
          </div>

          <div className="flex space-x-4 mb-4">
            <select value={filtroStatus} onChange={(e) => setFiltroStatus(e.target.value)} className="bg-white border border-slate-300 text-slate-900 text-sm rounded-md px-3 py-2">
              <option value="">Todos os Status</option>
              <option value="rascunho">Rascunho</option>
              <option value="enviado">Enviado</option>
              <option value="finalizado">Finalizado</option>
            </select>
            <select value={filtroUnidade} onChange={(e) => setFiltroUnidade(e.target.value)} className="bg-white border border-slate-300 text-slate-900 text-sm rounded-md px-3 py-2">
              <option value="">Todas as Unidades</option>
              <option value="UPA Anita">UPA Anita</option>
              <option value="Hospital Infantil">Hospital Infantil</option>
            </select>
          </div>

          <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3 font-medium">Nome do Paciente</th>
                    <th className="px-5 py-3 font-medium">CPF</th>
                    <th className="px-5 py-3 font-medium">MCV</th>
                    <th className="px-5 py-3 font-medium">Unidade</th>
                    <th className="px-5 py-3 font-medium">Data</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {filtered.map(f => (
                    <tr key={f.id} className="hover:bg-blue-50 transition-colors group">
                      <td className="px-5 py-3 text-sm font-medium text-slate-900">{f.paciente}</td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{f.cpf}</td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{f.mcv}</td>
                      <td className="px-5 py-3 text-xs text-slate-600">{f.unidade}</td>
                      <td className="px-5 py-3 text-xs text-slate-600 font-mono">{f.dataNotificacao}</td>
                      <td className="px-5 py-3">
                        <span className={`flex items-center w-fit px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider ${
                          f.status === 'finalizado' ? 'bg-green-500/10 text-green-600 border-green-500/20' :
                          f.status === 'rascunho' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' :
                          'bg-blue-500/10 text-blue-600 border-blue-500/20'
                        }`}>
                          {f.status === 'finalizado' ? <CheckCircle2 size={12} className="mr-1"/> : 
                           f.status === 'rascunho' ? <Clock size={12} className="mr-1"/> : 
                           <AlertCircle size={12} className="mr-1"/>}
                          {f.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right space-x-2">
                        <button onClick={() => handleEdit(f)} className="text-blue-600 hover:text-blue-700 px-2 py-1 text-xs font-semibold rounded bg-blue-500/10 border border-blue-500/20">Editar</button>
                        {f.status !== 'finalizado' && <button onClick={() => handleFinalizar(f.id)} className="text-green-600 hover:text-green-700 px-2 py-1 text-xs font-semibold rounded bg-green-500/10 border border-green-500/20">Finalizar</button>}
                        {f.status === 'finalizado' && <button onClick={() => openCancelModal(f)} className="text-red-600 hover:text-red-700 px-2 py-1 text-xs font-semibold rounded bg-red-500/10 border border-red-500/20">Cancelar</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {view === 'edit' && selectedForm && (
        <form onSubmit={handleSaveEdit} className="max-w-4xl space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">
              Edição Gerencial: {selectedForm.paciente}
            </h1>
            <button type="button" onClick={() => setView('list')} className="text-slate-600 hover:text-white text-sm font-semibold">Voltar</button>
          </div>

          <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Tipo de Exposição</label>
                <select value={selectedForm.tipoExposicao} onChange={(e) => setSelectedForm({...selectedForm, tipoExposicao: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900">
                  <option value="superficial">Superficial</option>
                  <option value="profunda">Profunda</option>
                  <option value="lambedura">Lambedura</option>
                  <option value="mordedura">Mordedura</option>
                  <option value="arranhão">Arranhão</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Local da Lesão</label>
                <input type="text" value={selectedForm.localLesao} onChange={(e) => setSelectedForm({...selectedForm, localLesao: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-300">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center">
                <Clock size={14} className="mr-2 text-blue-500" /> Atualização Automática de Esquema Vacinal
              </h3>
              <div className="bg-white border border-slate-300 rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-white text-slate-700 border-b border-slate-300 text-xs">
                    <tr><th className="px-4 py-2">Dose</th><th className="px-4 py-2">Data Prevista</th><th className="px-4 py-2">Data Real</th><th className="px-4 py-2">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-600 font-mono">
                    <tr>
                      <td className="px-4 py-2 font-bold text-slate-700">D0</td>
                      <td className="px-4 py-2">{selectedForm.esquemaVacinal?.d0?.prevista || '10/04/2025'}</td>
                      <td className="px-4 py-2 text-blue-600">{selectedForm.esquemaVacinal?.d0?.real || '10/04/2025'}</td>
                      <td className="px-4 py-2 text-green-600 font-bold uppercase text-xs">Em dia</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 font-bold text-slate-700">D+3</td>
                      <td className="px-4 py-2">{selectedForm.esquemaVacinal?.d3?.prevista || '13/04/2025'}</td>
                      <td className="px-4 py-2 text-blue-600">{selectedForm.esquemaVacinal?.d3?.real || '14/04/2025'}</td>
                      <td className="px-4 py-2 text-red-600 font-bold uppercase text-xs">Atrasado (Aplicado com atraso)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[10px] text-slate-500 mt-2">* Dados simulando integração externa da unidade vacinadora</p>
            </div>

            <div className="flex justify-end pt-4">
              <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-sm font-semibold transition-colors flex items-center space-x-2">
                <Save size={16} /> <span>Salvar Alterações</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {showCancelModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-slate-300 rounded-xl p-6 w-full max-w-md shadow-md animate-in zoom-in-95">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Cancelar Finalização</h2>
            <p className="text-sm text-slate-600 mb-4">Informe o motivo obrigatório para reverter o SINAN de {selectedForm?.paciente} para edição.</p>
            <textarea required value={cancelMotivo} onChange={(e) => setCancelMotivo(e.target.value)} rows={3} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 mb-4" placeholder="Ex: Dados preenchidos incorretamente..."></textarea>
            <div className="flex justify-end space-x-3">
              <button onClick={() => setShowCancelModal(false)} className="px-4 py-2 text-sm text-slate-600 hover:text-white">Voltar</button>
              <button onClick={confirmCancel} disabled={!cancelMotivo.trim()} className="px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-sm font-bold rounded">Confirmar Cancelamento</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestaoFormularios;
