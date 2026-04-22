import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formulatiosMock } from '../data/mock';
import { FileText, AlertTriangle, Syringe, ArrowLeft, Save, Send, Clock, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface FormularioSINANProps {
  defaultView?: 'form' | 'list' | 'rascunhos';
}

const FormularioSINAN: React.FC<FormularioSINANProps> = ({ defaultView = 'form' }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState(defaultView); 
  const [selectedForm, setSelectedForm] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    mcv: '',
    paciente: '',
    cpf: '',
    nascimento: '',
    sexo: '',
    endereco: '',
    telefone: '',
    tipoExposicao: '',
    localLesao: '',
    dataAcidente: '',
    tipoAnimal: '',
    situacaoAnimal: '',
    tipoFerimento: '',
    tratamentoIndicado: '',
    historicoVacinacao: '',
    primeiraDose: false,
    indicacaoSoro: false
  });

  const [bloqueio90Dias, setBloqueio90Dias] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState('');

  useEffect(() => {
    setView(defaultView);
    if (defaultView === 'form') {
      handleNew();
    }
  }, [defaultView]);

  const meusFormularios = formulatiosMock.filter(f => f.unidade === user?.unidade || f.unidade === 'UPA Anita');
  const meusRascunhos = meusFormularios.filter(f => f.status === 'rascunho');

  const handleEdit = (form: any) => {
    setSelectedForm(form);
    setFormData({
      mcv: form.mcv || '',
      paciente: form.paciente || '',
      cpf: form.cpf || '',
      nascimento: form.nascimento || '',
      sexo: form.sexo || '',
      endereco: form.endereco || '',
      telefone: form.telefone || '',
      tipoExposicao: form.tipoExposicao || '',
      localLesao: form.localLesao || '',
      dataAcidente: form.dataNotificacao || '',
      tipoAnimal: form.especieAnimal || '',
      situacaoAnimal: form.animalDomiciliado ? 'domiciliado' : 'errante',
      tipoFerimento: form.tipoExposicao || '',
      tratamentoIndicado: 'esquema_basico',
      historicoVacinacao: 'nao',
      primeiraDose: form.esquemaVacinal?.d0?.status === 'aplicada',
      indicacaoSoro: form.indicacaoSoro || false
    });
    setBloqueio90Dias(false);
    setView('form');
  };

  const handleNew = () => {
    setSelectedForm(null);
    setFormData({
      mcv: '', paciente: '', cpf: '', nascimento: '', sexo: '', endereco: '', telefone: '',
      tipoExposicao: '', localLesao: '', dataAcidente: '', tipoAnimal: '', situacaoAnimal: '',
      tipoFerimento: '', tratamentoIndicado: '', historicoVacinacao: '', primeiraDose: false, indicacaoSoro: false
    });
    setBloqueio90Dias(false);
    setSaveSuccess('');
  };

  const preencherExemplo = () => {
    setFormData({
      mcv: '000123',
      paciente: 'João da Silva',
      cpf: '12345678900',
      nascimento: '1985-04-12',
      sexo: 'M',
      endereco: 'Rua das Flores, 123 - Centro',
      telefone: '(16) 99999-8888',
      tipoExposicao: 'Mordedura',
      localLesao: 'Membros Inferiores',
      dataAcidente: '2025-06-15',
      tipoAnimal: 'Cachorro',
      situacaoAnimal: 'Desaparecido',
      tipoFerimento: 'Profundo',
      tratamentoIndicado: 'Soro + Vacina',
      historicoVacinacao: 'Nunca vacinado',
      primeiraDose: false,
      indicacaoSoro: false
    });
  };

  const checkMcv = (val: string) => {
    setFormData({...formData, mcv: val});
    if (val === '123456' && !selectedForm) {
      setBloqueio90Dias(true);
    } else {
      setBloqueio90Dias(false);
    }
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess('Rascunho salvo com sucesso.');
    setTimeout(() => setSaveSuccess(''), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bloqueio90Dias) return;
    
    setSaveSuccess('Formulário enviado com sucesso para o Gerente.');
    
    if (formData.indicacaoSoro) {
      setTimeout(() => {
        navigate('/soro/solicitar', { state: { mcv: formData.mcv, paciente: formData.paciente } });
      }, 1500);
    } else {
      setTimeout(() => {
        setView('list');
      }, 2000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* LISTA GERAL */}
      {view === 'list' && (
        <>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Meus Formulários SINAN</h1>
              <p className="text-slate-600 text-xs font-mono">{user?.unidade || 'UPA Anita'} - Histórico completo</p>
            </div>
            <button onClick={() => { handleNew(); setView('form'); }} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
              <FileText size={16} />
              <span>Novo SINAN</span>
            </button>
          </div>

          <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3 font-medium">MCV</th>
                    <th className="px-5 py-3 font-medium">Paciente</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {meusFormularios.map(f => (
                    <tr key={f.id} className="hover:bg-blue-50 transition-colors group cursor-pointer" onClick={() => handleEdit(f)}>
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{f.mcv}</td>
                      <td className="px-5 py-3 text-sm font-medium text-slate-900">{f.paciente}</td>
                      <td className="px-5 py-3">
                        <span className={`px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider ${f.status === 'enviado' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' : f.status === 'rascunho' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-green-500/10 text-green-600 border-green-500/20'}`}>
                          {f.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* RASCUNHOS */}
      {view === 'rascunhos' && (
        <>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Tarefas em Rascunho</h1>
            <p className="text-slate-600 text-xs font-mono">Fichas salvas incompletas</p>
          </div>
          <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3 font-medium">MCV</th>
                    <th className="px-5 py-3 font-medium">Paciente</th>
                    <th className="px-5 py-3 font-medium text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {meusRascunhos.length > 0 ? meusRascunhos.map(f => (
                    <tr key={f.id} className="hover:bg-blue-50 transition-colors group cursor-pointer" onClick={() => handleEdit(f)}>
                      <td className="px-5 py-3 font-mono text-xs text-amber-600">{f.mcv}</td>
                      <td className="px-5 py-3 text-sm font-medium text-slate-900">{f.paciente}</td>
                      <td className="px-5 py-3 text-right">
                        <button className="text-blue-600 hover:text-blue-700 text-[10px] uppercase font-bold tracking-wider">Continuar</button>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan={3} className="px-5 py-8 text-center text-slate-500">Nenhum rascunho pendente</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* FORMULÁRIO */}
      {view === 'form' && (
        <form className="max-w-4xl space-y-6">
          <div className="flex items-center space-x-4 justify-between">
            <div className="flex items-center space-x-4">
              {defaultView !== 'form' && (
                <button type="button" onClick={() => setView('list')} className="p-2 bg-white text-slate-600 hover:text-white rounded-full border border-slate-300">
                  <ArrowLeft size={16} />
                </button>
              )}
              <div>
                <h1 className="text-xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">
                  {selectedForm ? `Editar SINAN: ${selectedForm.paciente}` : 'Novo Formulário SINAN'}
                </h1>
                <p className="text-slate-600 text-xs font-mono">Ficha de Atendimento Antirrábico Humano</p>
              </div>
            </div>
            {!selectedForm && (
              <button type="button" onClick={preencherExemplo} className="text-[10px] uppercase font-bold tracking-wider bg-white border border-slate-300 px-3 py-1.5 rounded hover:bg-slate-100 transition-colors">
                Preencher Exemplo
              </button>
            )}
          </div>

          {bloqueio90Dias && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-md p-4 flex items-start space-x-3">
              <AlertTriangle className="text-red-500 mt-0.5 flex-shrink-0" size={20} />
              <div>
                <p className="text-sm font-bold text-red-600 mb-1">Bloqueio de Duplicidade</p>
                <p className="text-xs text-red-700">Já existe um formulário ativo para este paciente nos últimos 90 dias.</p>
              </div>
            </div>
          )}

          {saveSuccess && (
            <div className="bg-green-500/10 border border-green-500/50 rounded-md p-4 flex items-start space-x-3">
              <CheckCircle2 className="text-green-500 mt-0.5 flex-shrink-0" size={20} />
              <div>
                <p className="text-sm font-bold text-green-600">{saveSuccess}</p>
                {formData.indicacaoSoro && <p className="text-xs text-green-700 mt-1">Redirecionando para solicitação de soro...</p>}
              </div>
            </div>
          )}

          <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-6 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2">Identificação do Paciente</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">MCV (Matrícula)</label>
                <input type="text" value={formData.mcv} onChange={(e) => checkMcv(e.target.value)} disabled={!!selectedForm} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono disabled:opacity-50" placeholder="ex: 123456 para bloqueio"/>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome Completo</label>
                <input type="text" value={formData.paciente} onChange={(e) => setFormData({...formData, paciente: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">CPF</label>
                <input type="text" value={formData.cpf} onChange={(e) => setFormData({...formData, cpf: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Data Nascimento</label>
                <input type="date" value={formData.nascimento} onChange={(e) => setFormData({...formData, nascimento: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Sexo</label>
                <select value={formData.sexo} onChange={(e) => setFormData({...formData, sexo: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900">
                  <option value="">Selecione</option>
                  <option value="M">Masculino</option>
                  <option value="F">Feminino</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Endereço Completo</label>
                <input type="text" value={formData.endereco} onChange={(e) => setFormData({...formData, endereco: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Telefone</label>
                <input type="text" value={formData.telefone} onChange={(e) => setFormData({...formData, telefone: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
            </div>

            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest border-b border-slate-300 pb-2 pt-4">Dados da Exposição</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Data do Acidente</label>
                <input type="date" value={formData.dataAcidente} onChange={(e) => setFormData({...formData, dataAcidente: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Tipo de Exposição</label>
                <input type="text" value={formData.tipoExposicao} onChange={(e) => setFormData({...formData, tipoExposicao: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Local da Lesão</label>
                <input type="text" value={formData.localLesao} onChange={(e) => setFormData({...formData, localLesao: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Tipo do Animal</label>
                <input type="text" value={formData.tipoAnimal} onChange={(e) => setFormData({...formData, tipoAnimal: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Situação do Animal</label>
                <input type="text" value={formData.situacaoAnimal} onChange={(e) => setFormData({...formData, situacaoAnimal: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Histórico Vacinação</label>
                <input type="text" value={formData.historicoVacinacao} onChange={(e) => setFormData({...formData, historicoVacinacao: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-300">
              <div className="flex items-center space-x-3 mb-4">
                <input type="checkbox" id="primeiraDose" checked={formData.primeiraDose} onChange={(e) => setFormData({...formData, primeiraDose: e.target.checked})} className="w-4 h-4 rounded border-slate-300 bg-white text-blue-500 focus:ring-blue-500" />
                <label htmlFor="primeiraDose" className="text-sm font-semibold text-slate-900">Paciente tomou 1ª dose</label>
              </div>
              
              {formData.primeiraDose && (
                <div className="bg-white border border-slate-300 rounded-lg overflow-hidden animate-in slide-in-from-top-2">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-white text-slate-700 border-b border-slate-300 text-xs">
                      <tr><th className="px-4 py-2">Dose</th><th className="px-4 py-2">Data Prevista</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-600 font-mono">
                      <tr><td className="px-4 py-2 text-green-600 font-bold">1ª (D0)</td><td className="px-4 py-2">Hoje</td></tr>
                      <tr><td className="px-4 py-2">2ª (D+3)</td><td className="px-4 py-2">+3 dias (ex: 13/04)</td></tr>
                      <tr><td className="px-4 py-2">3ª (D+7)</td><td className="px-4 py-2">+7 dias (ex: 17/04)</td></tr>
                      <tr><td className="px-4 py-2">4ª (D+14)</td><td className="px-4 py-2">+14 dias (ex: 24/04)</td></tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-300">
              <div className="flex items-center space-x-3 mb-4">
                <input type="checkbox" id="indicacaoSoro" checked={formData.indicacaoSoro} onChange={(e) => setFormData({...formData, indicacaoSoro: e.target.checked})} className="w-4 h-4 rounded border-slate-300 bg-white text-blue-500 focus:ring-blue-500" />
                <label htmlFor="indicacaoSoro" className="text-sm font-semibold text-slate-900">Indicação de Soro Antirrábico</label>
              </div>

              {formData.indicacaoSoro && (
                <div className="bg-amber-500/10 border border-amber-500/50 p-4 rounded-lg flex items-center space-x-3 animate-in slide-in-from-top-2">
                  <Syringe className="text-amber-500 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-sm font-bold text-amber-600 mb-1">Ação Automática de Integração</p>
                    <p className="text-xs text-amber-800">Ao enviar, o sistema abrirá automaticamente o formulário de solicitação de soro vinculado a este paciente.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-slate-300">
              <button type="button" onClick={handleSaveDraft} className="px-6 py-2 bg-slate-700 hover:bg-slate-200 text-white rounded-md text-sm font-semibold transition-colors flex items-center space-x-2">
                <Save size={16} /> <span>Salvar Rascunho</span>
              </button>
              <button type="button" onClick={handleSubmit} disabled={bloqueio90Dias} className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-md text-sm font-semibold transition-colors flex items-center space-x-2 shadow-lg">
                <Send size={16} /> <span>Enviar para Gerente da VE</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default FormularioSINAN;
