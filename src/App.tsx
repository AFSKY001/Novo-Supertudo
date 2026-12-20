import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { MAIN_MENU } from './navigation';
import { ModulePlaceholder } from './components/ModulePlaceholder';

export default function App() {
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
          <Route path="/painel" element={<ModulePlaceholder title="Painel" />} />
          <Route path="/rotina" element={<ModulePlaceholder title="Rotina" />} />
          <Route path="/conferencia" element={<ModulePlaceholder title="Conferência" />} />
          <Route path="/gestao" element={<ModulePlaceholder title="Gestão" />} />
          <Route path="/ajustes" element={<ModulePlaceholder title="Ajustes" />} />
          <Route path="*" element={<ModulePlaceholder title="Página não encontrada" />} />
        </Routes>
      </main>
    </div>
  );
}
