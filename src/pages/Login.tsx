import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, AlertCircle, ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [view, setView] = useState<'login' | 'forgot' | 'sent'>('login');
  const [cpf, setCpf] = useState('');
  const [senha, setSenha] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const { login, user } = useAuth();

  useEffect(() => {
    if (user) {
      if (user.perfil === 'Admin') navigate('/dashboard');
      else if (user.perfil === 'Enfermeiro') navigate('/sinan/novo');
      else if (user.perfil === 'Gestor') navigate('/dashboard');
      else if (user.perfil === 'Digitador') navigate('/digitador');
    }
  }, [user, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(cpf, senha);
    if (!success) {
      setError(true);
    }
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setView('sent');
    }
  };

  if (view === 'sent') {
    return (
      <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-6 flex flex-col items-center justify-center text-center space-y-4">
          <CheckCircle2 className="text-green-500" size={48} />
          <div>
            <h3 className="text-lg font-bold text-green-600 mb-2">E-mail Enviado!</h3>
            <p className="text-sm text-green-700/80">Um link de recuperação foi enviado para seu e-mail ({email}). Verifique sua caixa de entrada.</p>
          </div>
        </div>
        <button
          onClick={() => setView('login')}
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 transition-all uppercase tracking-wider border border-slate-300"
        >
          <ArrowLeft size={16} />
          <span>Voltar ao Login</span>
        </button>
      </div>
    );
  }

  if (view === 'forgot') {
    return (
      <form onSubmit={handleForgot} className="space-y-6 animate-in slide-in-from-right-4 duration-300">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
            E-mail Cadastrado
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@exemplo.com"
              className="block w-full px-4 py-3 bg-white border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-600 focus:ring-blue-600/20 focus:ring-2 transition-all text-sm"
            />
          </div>
        </div>

        <div className="pt-2 space-y-3">
          <button
            type="submit"
            className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-bold text-white bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:bg-blue-500 transition-all uppercase tracking-wider border border-blue-500/50"
          >
            <Mail size={18} className="text-blue-200" />
            <span>Recuperar Senha</span>
          </button>
          
          <button
            type="button"
            onClick={() => setView('login')}
            className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-bold text-slate-600 hover:text-slate-900 transition-all uppercase tracking-wider"
          >
            <ArrowLeft size={16} />
            <span>Voltar</span>
          </button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleLogin} className="space-y-6 animate-in slide-in-from-left-4 duration-300">
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-md p-3 flex items-start space-x-3">
          <AlertCircle className="text-red-500 mt-0.5 flex-shrink-0" size={16} />
          <p className="text-xs text-red-600">Credenciais inválidas. Verifique CPF e senha.</p>
        </div>
      )}
      <div>
        <label htmlFor="cpf" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
          Registro Operacional (CPF)
        </label>
        <div className="relative">
          <input
            id="cpf"
            name="cpf"
            type="text"
            required
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            placeholder="000.000.000-00"
            className="block w-full px-4 py-3 bg-white border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-600 focus:ring-blue-600/20 focus:ring-2 transition-all font-mono text-sm"
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between items-end mb-2">
          <label htmlFor="password" className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
            Código de Acesso
          </label>
          <button type="button" onClick={() => setView('forgot')} className="text-xs text-blue-600 hover:text-blue-700 transition-colors">Esqueci a senha</button>
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type="password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="••••••••"
            className="block w-full px-4 py-3 bg-white border border-slate-300 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-600 focus:ring-blue-600/20 focus:ring-2 transition-all font-mono text-sm"
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-bold text-white bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:bg-blue-500 transition-all uppercase tracking-wider border border-blue-500/50"
        >
          <Activity size={18} className="text-blue-200" />
          <span>Autenticar Sessão</span>
        </button>
      </div>
    </form>
  );
};

export default Login;
