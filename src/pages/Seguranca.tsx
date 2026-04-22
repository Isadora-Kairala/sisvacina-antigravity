import React from 'react';

const Seguranca = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Segurança e Auditoria</h1>
        <p className="text-slate-600 text-xs font-mono">Configurações de autenticação e logs</p>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-slate-300 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Módulos de Segurança</h2>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span><span>Controle de Login CPF/Senha (ADM-05)</span></li>
          <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span><span>Recuperação de Senha Segura (ADM-06)</span></li>
          <li className="flex items-center space-x-2"><span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span><span>Logs de Acesso e Alterações</span></li>
        </ul>
      </div>
    </div>
  );
};

export default Seguranca;
