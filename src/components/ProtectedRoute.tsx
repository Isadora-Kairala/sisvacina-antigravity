import { Navigate, Outlet } from 'react-router-dom';
import { useAuth, type User } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  allowedRoles?: User['perfil'][];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.perfil)) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="bg-white border border-red-500/30 rounded-lg p-8 max-w-md w-full text-center shadow-md">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
            <span className="text-red-500 font-bold text-2xl">X</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-widest">Acesso Não Permitido</h1>
          <p className="text-slate-600 text-sm mb-6">Seu perfil ({user.perfil}) não possui os privilégios necessários para visualizar esta página.</p>
          <button 
            onClick={() => window.history.back()}
            className="w-full py-3 px-4 rounded-md text-sm font-bold text-slate-700 bg-slate-700 hover:bg-slate-200 transition-all uppercase tracking-wider"
          >
            Voltar Anterior
          </button>
        </div>
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
