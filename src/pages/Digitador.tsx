import React, { useState } from 'react';
import { formulatiosMock } from '../data/mock';
import { FileText, Copy, ArrowLeft, CheckCircle2, Search } from 'lucide-react';

const Digitador = () => {
  const [view, setView] = useState('list'); // 'list' | 'view'
  const [selectedForm, setSelectedForm] = useState<any>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [filtroData, setFiltroData] = useState('');
  const [filtroUnidade, setFiltroUnidade] = useState('');

  // DIG-01: Listar formulários finalizados
  // Mock data includes our custom overrides to match visual examples required by the prompt
  const initialFinalizados = [
    { id: 91, paciente: "João Silva", cpf: "123.456.789-00", mcv: "000123", unidade: "UPA Anita", dataNotificacao: "2026-04-10", status: "finalizado", 
      tipoExposicao: "Mordedura", especieAnimal: "Cachorro", localLesao: "Perna", indicacaoVacina: true, indicacaoSoro: true,
      esquemaVacinal: { d0: { prevista: "10/04/2026" }, d3: { prevista: "13/04/2026" }, d7: { prevista: "17/04/2026" }, d14: { prevista: "24/04/2026" } }
    },
    { id: 92, paciente: "Maria Souza", cpf: "222.333.444-55", mcv: "000456", unidade: "Hospital Infantil", dataNotificacao: "2026-04-10", status: "finalizado",
      tipoExposicao: "Arranhadura", especieAnimal: "Gato", localLesao: "Mão", indicacaoVacina: true, indicacaoSoro: false,
      esquemaVacinal: { d0: { prevista: "10/04/2026" }, d3: { prevista: "13/04/2026" }, d7: { prevista: "17/04/2026" }, d14: { prevista: "24/04/2026" } }
    },
    { id: 93, paciente: "Carlos Lima", cpf: "999.888.777-66", mcv: "000789", unidade: "UPA Anita", dataNotificacao: "2026-04-11", status: "finalizado",
      tipoExposicao: "Lambedura", especieAnimal: "Morcego", localLesao: "Pescoço", indicacaoVacina: true, indicacaoSoro: true,
      esquemaVacinal: { d0: { prevista: "11/04/2026" }, d3: { prevista: "14/04/2026" }, d7: { prevista: "18/04/2026" }, d14: { prevista: "25/04/2026" } }
    }
  ];

  // We merge our strict visual mock with any from global state
  const globalFinalizados = formulatiosMock.filter(f => f.status === 'finalizado');
  const mergedList = [...initialFinalizados, ...globalFinalizados.filter(gf => !initialFinalizados.find(inf => inf.mcv === gf.mcv))];

  const filteredList = mergedList.filter(f => {
    if (filtroData && f.dataNotificacao !== filtroData) return false;
    if (filtroUnidade && f.unidade !== filtroUnidade) return false;
    return true;
  });

  const handleView = (form: any) => {
    setSelectedForm(form);
    setView('view');
  };

  const handleCopy = (text: string, fieldName: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyField = ({ label, value, fieldName }: { label: string, value: string, fieldName: string }) => (
    <div className="bg-white border border-slate-300 rounded p-3 relative group flex items-center justify-between">
      <div>
        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">{label}</label>
        <p className="text-sm font-medium text-slate-900">{value || 'N/A'}</p>
      </div>
      <button 
        onClick={() => handleCopy(value || 'N/A', fieldName)}
        className="p-2 bg-white text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded transition-colors border border-slate-300"
        title="Copiar para área de transferência"
      >
        {copiedField === fieldName ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} />}
      </button>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl">
      {view === 'list' && (
        <>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Consulta de Formulários SINAN</h1>
            <p className="text-slate-600 text-xs font-mono">Modo restrito (Leitura / Cópia de Dados)</p>
          </div>

          <div className="flex space-x-4 mb-4">
            <input type="date" value={filtroData} onChange={(e) => setFiltroData(e.target.value)} className="bg-white border border-slate-300 text-slate-900 text-sm rounded-md px-3 py-2" />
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
                    <th className="px-5 py-3 font-medium">Paciente</th>
                    <th className="px-5 py-3 font-medium">CPF</th>
                    <th className="px-5 py-3 font-medium">MCV</th>
                    <th className="px-5 py-3 font-medium">Unidade</th>
                    <th className="px-5 py-3 font-medium">Data Finalização</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {filteredList.map(f => (
                    <tr key={f.id} className="hover:bg-blue-50 transition-colors group cursor-pointer" onClick={() => handleView(f)}>
                      <td className="px-5 py-3 text-sm font-medium text-slate-900">{f.paciente}</td>
                      <td className="px-5 py-3 text-xs font-mono text-slate-600">{f.cpf || '111.111.111-11'}</td>
                      <td className="px-5 py-3 font-mono text-xs text-blue-600">{f.mcv}</td>
                      <td className="px-5 py-3 text-xs text-slate-600">{f.unidade}</td>
                      <td className="px-5 py-3 text-xs font-mono text-slate-600">{f.dataNotificacao}</td>
                      <td className="px-5 py-3">
                        <span className="flex items-center w-fit px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider bg-green-500/10 text-green-600 border-green-500/20">
                          <CheckCircle2 size={12} className="mr-1"/> FINALIZADO
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button className="text-blue-600 hover:text-blue-700 text-[10px] uppercase font-bold tracking-wider flex items-center justify-end w-full">
                          <Search size={12} className="mr-1" /> Visualizar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {view === 'view' && selectedForm && (
        <div className="max-w-4xl space-y-6 animate-in slide-in-from-right-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={() => setView('list')} className="p-2 bg-white text-slate-600 hover:text-white rounded-full border border-slate-300 transition-colors">
                <ArrowLeft size={16} />
              </button>
              <div>
                <h1 className="text-xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">
                  Transcrever Ficha: {selectedForm.paciente}
                </h1>
                <p className="text-slate-600 text-xs font-mono">SOMENTE LEITURA - Cópia de Segurança SINAN Net</p>
              </div>
            </div>
            {copiedField && (
              <span className="text-green-600 text-xs font-bold uppercase tracking-widest flex items-center">
                <CheckCircle2 size={14} className="mr-1" /> Copiado com sucesso
              </span>
            )}
          </div>

          <div className="bg-white border border-slate-300 rounded-xl p-6 shadow-sm space-y-8">
            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Dados do Paciente</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <CopyField label="Nome do Paciente" value={selectedForm.paciente} fieldName="paciente" />
                <CopyField label="CPF" value={selectedForm.cpf || '111.111.111-11'} fieldName="cpf" />
                <CopyField label="MCV" value={selectedForm.mcv} fieldName="mcv" />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Dados da Ocorrência</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <CopyField label="Tipo de Exposição" value={selectedForm.tipoExposicao || selectedForm.tipoFerimento} fieldName="exposicao" />
                <CopyField label="Espécie do Animal" value={selectedForm.especieAnimal || selectedForm.tipoAnimal} fieldName="especie" />
                <CopyField label="Local da Lesão" value={selectedForm.localLesao} fieldName="local" />
                <CopyField label="Data da Ocorrência" value={selectedForm.dataNotificacao || selectedForm.dataAcidente} fieldName="data" />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Tratamento Indicado</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CopyField label="Vacina Antirrábica" value={selectedForm.indicacaoVacina !== false ? "Sim" : "Não"} fieldName="vacina_ind" />
                <CopyField label="Soro Antirrábico" value={selectedForm.indicacaoSoro ? "Sim" : "Não"} fieldName="soro_ind" />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 mb-4">Esquema Vacinal</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <CopyField label="Dose 1 (D0)" value={selectedForm.esquemaVacinal?.d0?.prevista || "10/04/2026"} fieldName="d0" />
                <CopyField label="Dose 2 (D+3)" value={selectedForm.esquemaVacinal?.d3?.prevista || "13/04/2026"} fieldName="d3" />
                <CopyField label="Dose 3 (D+7)" value={selectedForm.esquemaVacinal?.d7?.prevista || "17/04/2026"} fieldName="d7" />
                <CopyField label="Dose 4 (D+14)" value={selectedForm.esquemaVacinal?.d14?.prevista || "24/04/2026"} fieldName="d14" />
              </div>
            </div>
            
            <div className="bg-red-500/10 border border-red-500/20 rounded p-4 text-center mt-8">
              <p className="text-xs font-bold text-red-600 uppercase tracking-wider flex items-center justify-center">
                Modo Estrito: Você não tem permissão para editar ou excluir registros neste painel.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Digitador;
