import React, { useState } from 'react';
import { notificacoesWhatsappMock } from '../data/mock';
import { MessageCircle, CheckCircle2, XCircle, Clock } from 'lucide-react';

const Notificacoes = () => {
  const [activeTab, setActiveTab] = useState<'todos' | 'enviados' | 'pendentes' | 'falhas'>('todos');

  const getFiltered = () => {
    switch (activeTab) {
      case 'enviados': return notificacoesWhatsappMock.filter(n => n.status === 'enviado');
      case 'pendentes': return notificacoesWhatsappMock.filter(n => n.status === 'pendente');
      case 'falhas': return notificacoesWhatsappMock.filter(n => n.status === 'falha');
      default: return notificacoesWhatsappMock;
    }
  };

  const filtered = getFiltered();

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Painel WhatsApp</h1>
        <p className="text-slate-600 text-xs font-mono">Monitoramento de Disparos e Retornos</p>
      </div>

      <div className="flex space-x-1 border-b border-slate-300">
        <button onClick={() => setActiveTab('todos')} className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider ${activeTab === 'todos' ? 'text-blue-600 border-b-2 border-blue-500' : 'text-slate-500 hover:text-slate-700'}`}>Todos</button>
        <button onClick={() => setActiveTab('enviados')} className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider ${activeTab === 'enviados' ? 'text-green-600 border-b-2 border-green-500' : 'text-slate-500 hover:text-slate-700'}`}>Enviados</button>
        <button onClick={() => setActiveTab('pendentes')} className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider ${activeTab === 'pendentes' ? 'text-amber-600 border-b-2 border-amber-500' : 'text-slate-500 hover:text-slate-700'}`}>Pendentes</button>
        <button onClick={() => setActiveTab('falhas')} className={`px-4 py-2 text-sm font-semibold uppercase tracking-wider ${activeTab === 'falhas' ? 'text-red-600 border-b-2 border-red-500' : 'text-slate-500 hover:text-slate-700'}`}>Falhas</button>
      </div>

      <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 font-medium">Paciente / Contato</th>
                <th className="px-5 py-3 font-medium">Tipo / Dose</th>
                <th className="px-5 py-3 font-medium">Envio</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Confirmação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {filtered.map(n => (
                <tr key={n.id} className="hover:bg-blue-50 transition-colors group">
                  <td className="px-5 py-3">
                    <p className="text-sm font-medium text-slate-900">{n.paciente}</p>
                    <p className="text-xs font-mono text-slate-600 flex items-center mt-1"><MessageCircle size={10} className="mr-1" /> {n.telefone}</p>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${n.tipo === 'vacina' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'}`}>
                      {n.tipo}
                    </span>
                    {n.dose && <span className="ml-2 text-xs font-mono font-bold">{n.dose}</span>}
                  </td>
                  <td className="px-5 py-3 text-xs font-mono text-slate-600">
                    {n.dataEnvio || 'Aguardando CRON'}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`flex items-center w-fit text-xs font-bold uppercase ${
                      n.status === 'enviado' ? 'text-green-500' :
                      n.status === 'falha' ? 'text-red-500' : 'text-amber-500'
                    }`}>
                      {n.status === 'enviado' ? <CheckCircle2 size={14} className="mr-1"/> : 
                       n.status === 'falha' ? <XCircle size={14} className="mr-1"/> : 
                       <Clock size={14} className="mr-1"/>}
                      {n.status}
                    </span>
                    {n.motivoFalha && <p className="text-[10px] text-red-600/80 mt-1">{n.motivoFalha}</p>}
                  </td>
                  <td className="px-5 py-3 text-xs font-bold uppercase">
                    {n.confirmado ? <span className="text-green-600">CONFIRMADO</span> : n.status === 'enviado' ? <span className="text-slate-500">AGUARDANDO LEITURA</span> : '-'}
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

export default Notificacoes;
