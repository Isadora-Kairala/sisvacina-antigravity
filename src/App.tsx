import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FormularioSINAN from './pages/FormularioSINAN';
import SolicitacaoSoro from './pages/SolicitacaoSoro';
import GestaoFormularios from './pages/GestaoFormularios';
import BuscaPaciente from './pages/BuscaPaciente';
import Relatorios from './pages/Relatorios';
import Notificacoes from './pages/Notificacoes';
import Configuracoes from './pages/Configuracoes';
import Digitador from './pages/Digitador';
import GestaoUsuarios from './pages/GestaoUsuarios';
import Seguranca from './pages/Seguranca';
import ConfiguracoesWhatsapp from './pages/ConfiguracoesWhatsapp';
import GestaoSoro from './pages/GestaoSoro';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
          
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/login" replace />} />
            
            <Route element={<ProtectedRoute allowedRoles={['Admin', 'Gestor']} />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="relatorios" element={<Relatorios />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
              <Route path="configuracoes" element={<Configuracoes />} />
              <Route path="admin/usuarios" element={<GestaoUsuarios />} />
              <Route path="admin/seguranca" element={<Seguranca />} />
              <Route path="admin/whatsapp" element={<ConfiguracoesWhatsapp />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['Enfermeiro']} />}>
              <Route path="sinan/novo" element={<FormularioSINAN defaultView="form" />} />
              <Route path="sinan/meus-formularios" element={<FormularioSINAN defaultView="list" />} />
              <Route path="sinan/rascunhos" element={<FormularioSINAN defaultView="rascunhos" />} />
              <Route path="soro/solicitar" element={<SolicitacaoSoro />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['Gestor']} />}>
              <Route path="gestao" element={<GestaoFormularios />} />
              <Route path="gestao/soro" element={<GestaoSoro />} />
              <Route path="busca" element={<BuscaPaciente />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['Digitador']} />}>
              <Route path="digitador" element={<Digitador />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['Admin', 'Enfermeiro', 'Gestor', 'Digitador']} />}>
               <Route path="notificacoes" element={<Notificacoes />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
