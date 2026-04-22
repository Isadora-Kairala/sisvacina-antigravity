import React, { useState } from 'react';
import { usuariosMock } from '../data/mock';
import { Search, Plus, Edit2, ShieldOff, ShieldCheck, Save, X } from 'lucide-react';

const GestaoUsuarios = () => {
  const [usuarios, setUsuarios] = useState(usuariosMock);
  const [filtroPerfil, setFiltroPerfil] = useState('');
  const [filtroSituacao, setFiltroSituacao] = useState('');
  
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [usuarioForm, setUsuarioForm] = useState({ id: 0, nome: '', cpf: '', email: '', perfil: 'Admin', unidade: '', situacao: 'ativo', senha: '' });

  const handleToggleSituacao = (id: number) => {
    setUsuarios(usuarios.map(u => {
      if (u.id === id) {
        return { ...u, situacao: u.situacao === 'ativo' ? 'inativo' : 'ativo' };
      }
      return u;
    }));
  };

  const handleOpenNew = () => {
    setUsuarioForm({ id: 0, nome: '', cpf: '', email: '', perfil: 'Admin', unidade: '', situacao: 'ativo', senha: '' });
    setIsEditing(false);
    setShowModal(true);
  };

  const handleOpenEdit = (user: any) => {
    setUsuarioForm({ ...user });
    setIsEditing(true);
    setShowModal(true);
  };

  const handleSaveUsuario = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      setUsuarios(usuarios.map(u => u.id === usuarioForm.id ? usuarioForm : u));
    } else {
      const newId = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
      setUsuarios([...usuarios, { ...usuarioForm, id: newId }]);
    }
    setShowModal(false);
  };

  const filteredUsuarios = usuarios.filter(u => {
    if (filtroPerfil && u.perfil.toLowerCase() !== filtroPerfil.toLowerCase()) return false;
    if (filtroSituacao && u.situacao !== filtroSituacao) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-widest text-sm mb-1">Gestão de Usuários</h1>
          <p className="text-slate-600 text-xs font-mono">Controle de acessos e permissões do sistema</p>
        </div>
        <button onClick={handleOpenNew} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
          <Plus size={16} />
          <span>Novo Usuário</span>
        </button>
      </div>

      <div className="flex space-x-4 mb-4">
        <select value={filtroPerfil} onChange={(e) => setFiltroPerfil(e.target.value)} className="bg-white border border-slate-300 text-slate-900 text-sm rounded-md px-3 py-2">
          <option value="">Todos os Perfis</option>
          <option value="admin">Admin</option>
          <option value="enfermeiro">Enfermeiro</option>
          <option value="gerente">Gerente</option>
          <option value="digitador">Digitador</option>
        </select>
        <select value={filtroSituacao} onChange={(e) => setFiltroSituacao(e.target.value)} className="bg-white border border-slate-300 text-slate-900 text-sm rounded-md px-3 py-2">
          <option value="">Todas as Situações</option>
          <option value="ativo">Ativos</option>
          <option value="inativo">Inativos</option>
        </select>
      </div>

      <div className="bg-white rounded-md shadow-lg border border-slate-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-100 text-slate-900 border-b border-slate-300 text-[10px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 font-medium">Nome</th>
                <th className="px-5 py-3 font-medium">CPF</th>
                <th className="px-5 py-3 font-medium">E-mail</th>
                <th className="px-5 py-3 font-medium">Tipo</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {filteredUsuarios.map((user) => (
                <tr key={user.id} className="hover:bg-blue-50 transition-colors group">
                  <td className="px-5 py-3 text-sm font-medium text-slate-900">{user.nome}</td>
                  <td className="px-5 py-3 text-xs font-mono text-slate-600">{user.cpf}</td>
                  <td className="px-5 py-3 text-xs text-slate-600">{user.email || '—'}</td>
                  <td className="px-5 py-3 text-xs uppercase tracking-wider text-slate-600 font-bold">{user.perfil}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider ${user.situacao === 'ativo' ? 'bg-green-500/10 text-green-600 border-green-500/20' : 'bg-red-500/10 text-red-600 border-red-500/20'}`}>
                      {user.situacao}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right space-x-3">
                    <button onClick={() => handleOpenEdit(user)} className="text-blue-600 hover:text-blue-700 transition-colors inline-flex items-center" title="Editar">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleToggleSituacao(user.id)} className="text-slate-500 hover:text-slate-700 transition-colors inline-flex items-center" title={user.situacao === 'ativo' ? 'Inativar' : 'Ativar'}>
                      {user.situacao === 'ativo' ? <ShieldOff size={16} /> : <ShieldCheck size={16} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-slate-300 rounded-xl p-6 w-full max-w-xl shadow-md animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900">{isEditing ? 'Editar Usuário' : 'Criar Novo Usuário'}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-slate-700"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleSaveUsuario} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Nome Completo</label>
                  <input required type="text" value={usuarioForm.nome} onChange={e => setUsuarioForm({...usuarioForm, nome: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">CPF</label>
                  <input required type="text" value={usuarioForm.cpf} onChange={e => setUsuarioForm({...usuarioForm, cpf: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 font-mono" placeholder="12345678900" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">Tipo / Perfil</label>
                  <select value={usuarioForm.perfil} onChange={e => setUsuarioForm({...usuarioForm, perfil: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 uppercase">
                    <option value="Admin">Admin</option>
                    <option value="Enfermeiro">Enfermeiro</option>
                    <option value="Gestor">Gerente</option>
                    <option value="Digitador">Digitador</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">E-mail</label>
                  <input required type="email" value={usuarioForm.email} onChange={e => setUsuarioForm({...usuarioForm, email: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" placeholder="email@exemplo.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1">{isEditing ? 'Nova Senha (opcional)' : 'Senha'}</label>
                  <input required={!isEditing} type="password" value={usuarioForm.senha} onChange={e => setUsuarioForm({...usuarioForm, senha: e.target.value})} className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm text-slate-900" placeholder="••••••••" />
                </div>
              </div>
              
              <div className="pt-6 flex justify-end space-x-3 border-t border-slate-300">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded text-sm text-slate-600 hover:text-slate-900 transition-colors">Cancelar</button>
                <button type="submit" className="px-4 py-2 rounded flex items-center space-x-2 text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition-all">
                  <Save size={16} />
                  <span>{isEditing ? 'Salvar Alterações' : 'Cadastrar Usuário'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestaoUsuarios;
