import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { MAIN_MENU } from './navigation';
import { ModulePlaceholder } from './components/ModulePlaceholder';
import { Entrar } from './pages/Entrar';
import { TrocarSenha } from './pages/TrocarSenha';
import { Ajustes } from './pages/Ajustes';
import { Painel } from './pages/Painel';
import { Rotina } from './pages/Rotina';
import { Gestao } from './pages/Gestao';
import { configuracaoAusente } from './lib/supabase';
import './styles/auth.css';

export default function App() {
  return (
    <AuthProvider>
      <Portao />
    </AuthProvider>
  );
}

function Portao() {
  const { carregando, sessao, perfil } = useAuth();

  if (configuracaoAusente) {
    return (
      <main className="auth-page">
        <p className="campo-erro">Configuração do Supabase ausente neste ambiente.</p>
      </main>
    );
  }
  if (carregando) {
    return (
      <main className="auth-page">
        <p className="texto-suave">Carregando…</p>
      </main>
    );
  }
  if (!sessao || !perfil) return <Entrar />;
  if (perfil.trocaSenhaPendente) return <TrocarSenha />;
  return <Aplicativo />;
}

function Aplicativo() {
  return (
    <div className="app-shell">
      <nav className="main-nav" aria-label="Menu principal">
        {MAIN_MENU.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-item is-active' : 'nav-item')}
          >
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <main className="app-main" id="conteudo">
        <Routes>
          <Route path="/" element={<Navigate to="/painel" replace />} />
          <Route path="/painel" element={<Painel />} />
          <Route path="/rotina" element={<Rotina />} />
          <Route path="/conferencia" element={<ModulePlaceholder title="Conferência" />} />
          <Route path="/gestao" element={<Gestao />} />
          <Route path="/ajustes" element={<Ajustes />} />
          <Route path="*" element={<ModulePlaceholder title="Página não encontrada" />} />
        </Routes>
      </main>
    </div>
  );
}
