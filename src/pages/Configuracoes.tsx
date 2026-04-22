const Configuracoes = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-900">Configurações do Sistema</h1>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <p className="text-slate-500">Gerenciamento de usuários, perfis de acesso (Admin, Enfermeiro, Gestor, Digitador) e unidades de saúde.</p>
      </div>
    </div>
  );
};

export default Configuracoes;
