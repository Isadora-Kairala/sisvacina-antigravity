import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 selection:bg-blue-600/30">
      <div className="max-w-md w-full bg-white rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden border border-slate-300 relative">
        <div className="absolute top-0 inset-x-0 h-1 bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.8)]"></div>
        <div className="p-10">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              SISVACINA <span className="text-blue-500 drop-shadow-[0_0_8px_rgba(37,99,235,0.6)]">VE</span>
            </h1>
            <p className="text-slate-600 mt-2 text-sm uppercase tracking-widest font-medium">Controle Epidemiológico</p>
          </div>
          {children}
        </div>
        <div className="bg-white p-4 border-t border-slate-300/50 text-center text-xs text-slate-500 uppercase tracking-wider">
          Secretaria Municipal de Saúde de Franca/SP
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
