import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Syringe, Users, BarChart3, Bell, Settings, ClipboardList, Activity, LogOut, ShieldAlert, MessageSquare } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    if (!user) return [];

    switch (user.perfil) {
      case 'Admin':
        return [
          { name: 'Dashboard Admin', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
          { name: 'Gestão de Usuários', path: '/admin/usuarios', icon: <Users size={18} /> },
          { name: 'Segurança', path: '/admin/seguranca', icon: <ShieldAlert size={18} /> },
          { name: 'Config. WhatsApp', path: '/admin/whatsapp', icon: <MessageSquare size={18} /> },
          { name: 'Relatórios', path: '/relatorios', icon: <BarChart3 size={18} /> },
          { name: 'Notificações', path: '/notificacoes', icon: <Bell size={18} />, badge: 2 },
        ];
      case 'Enfermeiro':
        return [
          { name: 'Novo SINAN', path: '/sinan/novo', icon: <FileText size={18} /> },
          { name: 'Meus Formulários', path: '/sinan/meus-formularios', icon: <ClipboardList size={18} /> },
          { name: 'Rascunhos', path: '/sinan/rascunhos', icon: <FileText size={18} /> },
          { name: 'Solicitação de Soro', path: '/soro/solicitar', icon: <Syringe size={18} /> },
          { name: 'Notificações', path: '/notificacoes', icon: <Bell size={18} /> },
        ];
      case 'Gestor':
        return [
          { name: 'Painel Gestão', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
          { name: 'Gestão SINAN', path: '/gestao', icon: <ClipboardList size={18} />, badge: 3 },
          { name: 'Gestão Soro', path: '/gestao/soro', icon: <Syringe size={18} /> },
          { name: 'Pacientes', path: '/busca', icon: <Users size={18} /> },
          { name: 'Relatórios', path: '/relatorios', icon: <BarChart3 size={18} /> },
          { name: 'Notificações', path: '/notificacoes', icon: <Bell size={18} />, badge: 5 },
        ];
      case 'Digitador':
        return [
          { name: 'Consultar Formulários', path: '/digitador', icon: <FileText size={18} /> },
          { name: 'Notificações', path: '/notificacoes', icon: <Bell size={18} /> },
        ];
      default:
        return [];
    }
  };

  const filteredNavItems = getNavItems();

  return (
    <aside className="w-64 bg-slate-100 border-r border-blue-600/20 flex flex-col z-20">
      <div className="h-16 flex items-center px-6 border-b border-slate-200">
        <Activity className="text-blue-500 mr-3" size={24} />
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          SISVACINA <span className="text-blue-500">VE</span>
        </h1>
      </div>
      
      <div className="px-4 py-3 mt-2">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 px-2">Menu Principal</p>
        <nav className="flex-1 overflow-y-auto">
          <ul className="space-y-1">
            {filteredNavItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-md transition-all text-sm font-medium ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 border-l-[3px] border-blue-600' 
                        : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900 border-l-[3px] border-transparent'
                    }`
                  }
                >
                  <div className="flex items-center space-x-3">
                    {item.icon}
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-red-500/20 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-500/30">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-200 bg-slate-100/50">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-md bg-blue-50 border border-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-600">
            {user?.nome.substring(0, 2).toUpperCase() || 'AD'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">{user?.nome || 'Não logado'}</p>
            <p className="text-xs text-blue-500/80 truncate uppercase tracking-wider font-semibold">{user?.perfil || 'Sem perfil'}</p>
          </div>
          <button onClick={handleLogout} className="text-slate-500 hover:text-red-600 transition-colors" title="Sair">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
