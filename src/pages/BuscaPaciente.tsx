import React, { useState } from 'react';
import { Search, User, FileText, Syringe, AlertTriangle, CheckCircle2 } from 'lucide-react';

const BuscaPaciente = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [paciente, setPaciente] = useState<any>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    
    // GER-10: Busca por CPF ou MCV (Simulação João Silva)
    if (searchTerm === '000123' || searchTerm === '12345678900') {
      setPaciente({
        mcv: '000123',
        nome: 'João Silva',
        cpf: '123.456.789-00',
        nascimento: '12/04/1985',
        statusGeral: 'atrasado',
        historico: {
          sinan: 'Finalizado',
          soro: 'Aplicado'
        },
        vacinas: [
          { dose: '1ª Dose (D0)', status: 'ok', data: '10/04/2025' },
          { dose: '2ª Dose (D+3)', status: 'ok', data: '13/04/2025' },
          { dose: '3ª Dose (D+7)', status: 'atrasada', data: '17/04/2025 (Pendente)' },
          { dose: '4ª Dose (D+14)', status: 'pendente', data: '24/04/2025' }
        ]
      });
    } else {
      setPaciente(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Busca de Pacientes</h1>
        <p className="text-slate-600 text-xs font-mono">Consulta unificada de prontuário e histórico de atendimento</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-300 p-6">
        <form onSubmit={handleSearch} className="flex space-x-4 items-end">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Buscar por CPF ou MCV</label>
            <div className="relative">
              <input 
                type="text" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-sm text-slate-900 font-mono pl-11" 
                placeholder="Ex: 000123 ou 12345678900" 
              />
              <Search size={18} className="absolute left-4 top-3 text-slate-500" />
            </div>
          </div>
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-md text-sm font-semibold transition-colors flex items-center shadow-lg h-11">
            Consultar Histórico
          </button>
        </form>
      </div>

      {searched && !paciente && (
        <div className="bg-white border border-slate-300 rounded-xl p-8 text-center text-slate-600">
          <User size={48} className="mx-auto text-slate-600 mb-4" />
          <p className="text-lg font-medium text-slate-700">Paciente não encontrado</p>
          <p className="text-sm">Verifique o número do MCV ou CPF digitado.</p>
        </div>
      )}

      {paciente && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4">
          <div className="bg-white border border-slate-300 rounded-xl p-6 shadow-sm relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-full -mr-8 -mt-8 ${paciente.statusGeral === 'atrasado' ? 'bg-red-500/10' : 'bg-green-500/10'}`}></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border-2 border-slate-300">
                  <User size={32} className="text-slate-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{paciente.nome}</h2>
                  <div className="flex space-x-4 text-xs font-mono text-slate-600 mt-1">
                    <span>CPF: {paciente.cpf}</span>
                    <span>MCV: {paciente.mcv}</span>
                    <span>Nasc: {paciente.nascimento}</span>
                  </div>
                </div>
              </div>
              
              <div className={`flex flex-col items-end`}>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Status Geral</span>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  paciente.statusGeral === 'atrasado' ? 'bg-red-500/10 text-red-600 border-red-500/20' : 'bg-green-500/10 text-green-600 border-green-500/20'
                }`}>
                  {paciente.statusGeral === 'atrasado' ? 'Em Atraso Vacinal' : 'Esquema em Dia'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 relative z-10">
              
              <div className="bg-white border border-slate-300 rounded-lg p-5">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4 flex items-center">
                  <FileText size={14} className="mr-2 text-blue-500" /> Histórico de Processos
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-600">Notificação SINAN</span>
                    <span className="text-xs font-bold text-green-600 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">{paciente.historico.sinan}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-600">Solicitação de Soro</span>
                    <span className="text-xs font-bold text-blue-600 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">{paciente.historico.soro}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-300 rounded-lg p-5">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4 flex items-center">
                  <Syringe size={14} className="mr-2 text-amber-500" /> Histórico Vacinal
                </h3>
                <div className="space-y-3">
                  {paciente.vacinas.map((v: any, index: number) => (
                    <div key={index} className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        {v.status === 'ok' ? <CheckCircle2 size={16} className="text-green-500" /> : 
                         v.status === 'atrasada' ? <AlertTriangle size={16} className="text-red-500" /> : 
                         <div className="w-4 h-4 rounded-full border-2 border-slate-300"></div>}
                        <span className={`text-sm font-medium ${v.status === 'atrasada' ? 'text-red-600' : 'text-slate-700'}`}>{v.dose}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-500">{v.data}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuscaPaciente;
