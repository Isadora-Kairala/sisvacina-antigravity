import { Bell, Search, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-10">
      <div className="flex items-center w-1/2">
        <div className="relative w-full max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-slate-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white/50 text-slate-900 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-600 focus:ring-blue-600/20 focus:ring-2 sm:text-sm transition-colors font-mono"
            placeholder="Buscar paciente (MCV / CPF)..."
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="text-xs text-slate-600 mr-4 flex items-center space-x-2 bg-white/50 px-3 py-1.5 rounded-md border border-slate-300">
          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(22,163,74,0.8)]"></span>
          <span className="uppercase tracking-wider font-medium">Sistema Online</span>
        </div>
        
        <button className="text-slate-600 hover:text-blue-600 transition-colors relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 block h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-slate-900 shadow-[0_0_8px_rgba(220,38,38,0.8)]"></span>
        </button>
        
        <div className="h-6 w-px bg-slate-700 mx-2"></div>
        
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
          title="Encerrar Sessão"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
