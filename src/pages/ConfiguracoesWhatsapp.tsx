import React, { useState } from 'react';
import { Save, CheckCircle2, Clock } from 'lucide-react';

const ConfiguracoesWhatsapp = () => {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Configurações WhatsApp</h1>
        <p className="text-slate-600 text-xs font-mono">Gerenciamento da API e Templates de Notificação</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-300 p-6">
          <h2 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Integração API</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Token de Autenticação (ADM-07)</label>
              <input type="text" defaultValue="abc123-token-whatsapp-demo" className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Horário de Envio (ADM-09)</label>
              <div className="relative">
                <input type="time" defaultValue="08:00" className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono pl-10" />
                <Clock size={16} className="absolute left-3 top-2.5 text-slate-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-300 p-6">
          <h2 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Templates de Mensagens (ADM-08)</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Mensagem de Vacina</label>
              <textarea rows={3} defaultValue="Olá, sua próxima dose da vacina antirrábica está agendada para amanhã. Compareça à unidade de saúde." className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Mensagem de Soro</label>
              <textarea rows={3} defaultValue="Você precisa comparecer à unidade para aplicação do soro antirrábico o quanto antes." className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
            </div>
          </div>
        </div>

        <div className="flex justify-end items-center space-x-4">
          {saved && <span className="text-green-600 text-sm font-semibold flex items-center"><CheckCircle2 size={16} className="mr-1" /> Configurações salvas</span>}
          <button type="submit" className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-md text-sm font-semibold transition-colors flex items-center shadow-lg">
            <Save size={16} className="mr-2" /> Salvar Configurações
          </button>
        </div>
      </form>
    </div>
  );
};
export default ConfiguracoesWhatsapp;
