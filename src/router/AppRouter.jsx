import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../auth/ProtectedRoute.jsx';

// Páginas públicas
import Login        from '../pages/Login.jsx';
import NotAuthorized from '../pages/NotAuthorized.jsx';

// Portal Donante
import DonantePage        from '../portals/donante/DonantePage.jsx';
import DonanteHome        from '../portals/donante/pages/Dashboard.jsx';
import MisDonaciones      from '../portals/donante/pages/MisDonaciones.jsx';
import NecesidadesPublicas from '../portals/donante/pages/NecesidadesPublicas.jsx';
import NuevaDonacion      from '../portals/donante/pages/NuevaDonacion.jsx';
import Perfil             from '../portals/donante/pages/Perfil.jsx';

// Portal Admin
import AdminPage         from '../portals/admin/AdminPage.jsx';
import AdminHome         from '../portals/admin/pages/Dashboard.jsx';
import GestionLogistica  from '../portals/admin/pages/GestionLogistica.jsx';
import MatchingPanel     from '../portals/admin/pages/MatchingPanel.jsx';
import Organizaciones    from '../portals/admin/pages/Organizaciones.jsx';
import NecesidadesAdmin  from '../portals/admin/pages/NecesidadesAdmin.jsx';

export const ROLES = {
  ADMIN:        'ADMIN',
  ORGANIZACION: 'ORGANIZACION',
  DONANTE:      'DONANTE',
  ANONIMO:      'ANONIMO',
};

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta raíz → portal donante */}
        <Route path="/" element={<Navigate to="/donante" replace />} />
        <Route path="/login"        element={<Login />} />
        <Route path="/no-autorizado" element={<NotAuthorized />} />

        {/* ── Portal Donante: DONANTE + ANONIMO ── */}
        <Route
          path="/donante"
          element={
            <ProtectedRoute
              allowedRoles={[ROLES.DONANTE, ROLES.ANONIMO]}
              redirectTo="/login"
            />
          }
        >
          <Route element={<DonantePage />}>
            <Route index                   element={<DonanteHome />} />
            <Route path="mis-donaciones"   element={<MisDonaciones />} />
            <Route path="necesidades"      element={<NecesidadesPublicas />} />
            <Route path="nueva-donacion"   element={<NuevaDonacion />} />
            <Route path="perfil"           element={<Perfil />} />
          </Route>
        </Route>

        {/* ── Portal Admin: ADMIN + ORGANIZACION ── */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute
              allowedRoles={[ROLES.ADMIN, ROLES.ORGANIZACION]}
              redirectTo="/no-autorizado"
            />
          }
        >
          <Route element={<AdminPage />}>
            <Route index                    element={<AdminHome />} />
            <Route path="logistica"         element={<GestionLogistica />} />
            <Route path="matching"          element={<MatchingPanel />} />
            <Route path="organizaciones"    element={<Organizaciones />} />
            <Route path="necesidades"       element={<NecesidadesAdmin />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
