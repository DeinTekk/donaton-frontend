import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth.js';

const NAV_ITEMS = [
  { to: '/admin',               label: 'Dashboard',      icon: '📊', end: true },
  { to: '/admin/necesidades',   label: 'Necesidades',    icon: '📋' },
  { to: '/admin/logistica',     label: 'Logística',      icon: '🚚' },
  { to: '/admin/matching',      label: 'Matching',       icon: '🔗' },
  { to: '/admin/organizaciones',label: 'Organizaciones', icon: '🏢' },
];

export default function AdminPage() {
  const { user, role, logout } = useAuth();

  const sidebarColor = role === 'ADMIN' ? '#1A1040' : '#0F2D24';

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside style={{
        width: 'var(--sidebar-w)', position: 'fixed', top: 0, left: 0,
        height: '100vh', background: sidebarColor,
        display: 'flex', flexDirection: 'column',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        zIndex: 20,
      }}>
        {/* Logo */}
        <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: role === 'ADMIN' ? '#3C3489' : 'var(--brand-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}>
              {role === 'ADMIN' ? '🛡' : '🏢'}
            </div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 16, lineHeight: 1 }}>Donaton</div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, marginTop: 2 }}>
                {role === 'ADMIN' ? 'Panel Admin' : 'Panel Organización'}
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV_ITEMS.map(({ to, label, icon, end }) => (
            <NavLink
              key={to} to={to} end={end}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8, fontSize: 14,
                fontWeight: isActive ? 500 : 400,
                color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                transition: 'all 0.15s', textDecoration: 'none',
              })}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Role badge + user */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: role === 'ADMIN' ? '#3C3489' : 'var(--brand-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 600, fontSize: 13, flexShrink: 0,
            }}>
              {user?.nombre?.[0]?.toUpperCase() ?? 'A'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.nombre ?? 'Administrador'}
              </div>
              <span className={`tag-role-${role}`} style={{
                fontSize: 10, padding: '1px 7px', borderRadius: 99,
                fontWeight: 600, display: 'inline-block',
              }}>
                {role}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            style={{
              width: '100%', padding: '8px', borderRadius: 8,
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)', fontSize: 13, cursor: 'pointer',
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="main-content">
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
