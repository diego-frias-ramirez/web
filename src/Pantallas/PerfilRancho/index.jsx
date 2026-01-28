// src/Pantallas/PerfilRancho/index.jsx
import './style.css';
import { useState, useEffect } from 'react';

export default function PerfilRanchoTemplate({ onNavigate }) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Cargar tema guardado al iniciar
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark' || (savedTheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.body.classList.add('dark-theme');
    }
  }, []);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const goToChat = () => {
    onNavigate('chat');
  };

  return (
    <div className="container">
      {/* SIDEBAR */}
      <div className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-circle" onClick={toggleSidebar}>
            <svg viewBox="0 0 24 24" style={{ width: '22px', height: '22px' }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
            <svg className="expand-icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
          </div>
          <span className="project-name">Gandia 7</span>
          <div className="sidebar-toggle" onClick={toggleSidebar}>
            <svg className="icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
          </div>
        </div>

        <div className="sidebar-menu">
          <div className="menu-item" onClick={() => onNavigate('chat')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>Chat</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <span>Pasaportes</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Gemelos</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            <span>Monitoreo</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span>Certificación</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4"></path>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
            </svg>
            <span>Verificación</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('historial')}>
            <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>Historial</span>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="user-avatar">JP</div>
          <span className="user-name">Jorge Paredes</span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <div className="top-bar">
          <div className="top-bar-left">
            <button className="back-to-chat" onClick={goToChat}>
              <svg className="icon" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              <span>Volver al Chat</span>
            </button>
            <span className="page-title">Perfil de Rancho</span>
          </div>
          <button className="notification-btn" onClick={() => onNavigate('notificaciones')}>
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </button>
        </div>

        <div className="profile-content">
          {/* PROFILE HEADER */}
          <div className="profile-header">
            <div className="header-actions">
              <button className="action-btn secondary">
                <svg className="icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
                  <polyline points="6 9 6 2 18 2 18 9"></polyline>
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                  <rect x="6" y="14" width="12" height="8"></rect>
                </svg>
                <span>Exportar Ficha</span>
              </button>
              <button className="action-btn primary">
                <svg className="icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                <span>Editar Perfil</span>
              </button>
            </div>
            
            {/* BANNER CON BADGE DE ESTADO EN LA ESQUINA SUPERIOR IZQUIERDA */}
            <div 
              className="header-banner" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1600&h=400&fit=crop')" }}
            >
              <div className="status-badge">
                <span className="status-dot"></span>
                ACTIVO
              </div>
            </div>
            
            <div className="header-info">
              <div className="header-profile">
                <div className="ranch-logo">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </div>
                <div className="ranch-details">
                  <h1 className="ranch-name">Rancho El Búfalo Dorado</h1>
                  <p className="ranch-description">Rancho ganadero especializado en la cría y engorda de ganado bovino de alta calidad.</p>
                </div>
              </div>
            </div>
          </div>

          {/* CARDS GRID */}
          <div className="cards-grid">
            {/* Información Básica */}
            <div className="card" style={{ gridColumn: 'span 5' }}>
              <div className="card-header">
                <div className="card-icon">
                  <svg className="icon" viewBox="0 0 24 24">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <h3 className="card-title">Información Básica</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                <div className="info-row">
                  <span className="info-label">UPP (Identificador)</span>
                  <span className="info-value">UPP-12345-MX</span>
                </div>
                <div className="info-row">
                  <span className="info-label">RFC</span>
                  <span className="info-value">GAND750101-H52</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Tipo de Operación</span>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                    <span style={{ padding: '4px 10px', background: '#f5f5f4', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>Cría</span>
                    <span style={{ padding: '4px 10px', background: '#f5f5f4', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>Engorda</span>
                  </div>
                </div>
                <div className="info-row">
                  <span className="info-label">Ubicación</span>
                  <span className="info-value">Km 45 Carr. Panamericana, Chihuahua, MX</span>
                </div>
                <div className="info-row" style={{ gridColumn: 'span 2', paddingTop: '12px', borderTop: '1px solid #e7e5e4' }}>
                  <span className="info-label">Última actualización</span>
                  <span className="info-value">12 de Febrero, 2025</span>
                </div>
              </div>
            </div>

            {/* Estado Sanitario */}
            <div className="card" style={{ gridColumn: 'span 3' }}>
              <div className="card-header">
                <div className="card-icon">
                  <svg className="icon" viewBox="0 0 24 24">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                </div>
                <h3 className="card-title">Estado Sanitario</h3>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span className="info-label">Cumplimiento Trazabilidad</span>
                  <span style={{ fontWeight: '700', color: '#2E7D32' }}>92%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#f5f5f4', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '92%', height: '100%', background: 'linear-gradient(90deg, #4bbe4f 0%, #2E7D32 100%)' }}></div>
                </div>
              </div>
              <div className="info-row">
                <span className="info-label">Próxima Auditoría</span>
                <span className="info-value">15 Enero 2026</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <span style={{ padding: '6px 12px', background: '#f5f5f4', borderRadius: '6px', fontSize: '11px', fontWeight: '700', color: '#57534e' }}>SENASICA</span>
                <span style={{ padding: '6px 12px', background: '#f5f5f4', borderRadius: '6px', fontSize: '11px', fontWeight: '700', color: '#57534e' }}>USDA</span>
              </div>
            </div>

            {/* Datos Operativos */}
            <div className="card" style={{ gridColumn: 'span 4' }}>
              <div className="card-header">
                <div className="card-icon">
                  <svg className="icon" viewBox="0 0 24 24">
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
                <h3 className="card-title">Datos Operativos</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '16px' }}>
                <div style={{ padding: '16px', background: '#f6f8f6', borderRadius: '10px', border: '1px solid #e7e5e4' }}>
                  <p className="info-label" style={{ marginBottom: '4px' }}>Total Animales</p>
                  <p style={{ fontSize: '28px', fontWeight: '800', color: '#0A4D2E' }}>452</p>
                </div>
                <div style={{ padding: '16px', background: '#f6f8f6', borderRadius: '10px', border: '1px solid #e7e5e4' }}>
                  <p className="info-label" style={{ marginBottom: '4px' }}>Corrales</p>
                  <p style={{ fontSize: '28px', fontWeight: '800', color: '#0A4D2E' }}>14</p>
                </div>
              </div>
              <div className="info-row">
                <span className="info-label">Extensión</span>
                <span className="info-value">180 hectáreas</span>
              </div>
              <div className="info-row">
                <span className="info-label">Razas principales</span>
                <span className="info-value">Angus, Hereford</span>
              </div>
            </div>

            {/* Mapa del Rancho */}
            <div className="card" style={{ gridColumn: 'span 7', padding: 0, overflow: 'hidden', minHeight: '400px' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid #e7e5e4', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="card-icon">
                    <svg className="icon" viewBox="0 0 24 24">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <h3 className="card-title">Mapa del Rancho</h3>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ padding: '6px 12px', background: '#fef2f2', color: '#dc2626', borderRadius: '20px', fontSize: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '14px', height: '14px' }}>
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                      <line x1="12" y1="9" x2="12" y2="13"></line>
                      <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                    1 Alerta
                  </span>
                </div>
              </div>
              <div style={{ position: 'relative', height: '350px', background: '#f5f5f4' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=400&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.2))' }}></div>
                
                {/* Corrales */}
                <div 
                  style={{ 
                    position: 'absolute', top: '15%', left: '12%', width: '22%', height: '28%', 
                    border: '2px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.15)', 
                    borderRadius: '4px', backdropFilter: 'blur(2px)', cursor: 'pointer', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                >
                  <span style={{ color: 'white', fontWeight: '700', textShadow: '0 2px 4px rgba(0,0,0,0.3)', fontSize: '13px' }}>C-01</span>
                </div>
                <div 
                  style={{ 
                    position: 'absolute', top: '15%', left: '38%', width: '20%', height: '28%', 
                    border: '2px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.15)', 
                    borderRadius: '4px', backdropFilter: 'blur(2px)', cursor: 'pointer', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                >
                  <span style={{ color: 'white', fontWeight: '700', textShadow: '0 2px 4px rgba(0,0,0,0.3)', fontSize: '13px' }}>C-02</span>
                </div>
                <div 
                  style={{ 
                    position: 'absolute', top: '52%', left: '12%', width: '28%', height: '30%', 
                    border: '2px solid #E67E22', background: 'rgba(230, 126, 34, 0.25)', 
                    borderRadius: '4px', backdropFilter: 'blur(2px)', cursor: 'pointer', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    animation: 'alertPulse 2s ease-in-out infinite'
                  }}
                >
                  <div style={{ 
                    position: 'absolute', top: '-12px', right: '-12px', width: '28px', height: '28px', 
                    background: '#E67E22', borderRadius: '50%', border: '3px solid white', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)' 
                  }}>
                    <svg viewBox="0 0 24 24" style={{ width: '14px', height: '14px', stroke: 'white', fill: 'none', strokeWidth: '3' }}>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                  </div>
                  <span style={{ color: 'white', fontWeight: '700', textShadow: '0 2px 4px rgba(0,0,0,0.3)', fontSize: '13px' }}>C-03</span>
                </div>
                <div 
                  style={{ 
                    position: 'absolute', top: '52%', left: '43%', width: '18%', height: '30%', 
                    border: '2px solid rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.15)', 
                    borderRadius: '4px', backdropFilter: 'blur(2px)', cursor: 'pointer', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                >
                  <span style={{ color: 'white', fontWeight: '700', textShadow: '0 2px 4px rgba(0,0,0,0.3)', fontSize: '13px' }}>C-04</span>
                </div>

                {/* Drone */}
                <div style={{ position: 'absolute', top: '30%', left: '70%', cursor: 'pointer' }}>
                  <div style={{ 
                    width: '36px', height: '36px', background: '#3b82f6', borderRadius: '50%', 
                    border: '3px solid white', boxShadow: '0 2px 12px rgba(0,0,0,0.3)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}>
                    <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px', stroke: 'white', fill: 'none', strokeWidth: '2' }}>
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                </div>

                {/* Controles del mapa */}
                <div style={{ position: 'absolute', bottom: '16px', right: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button style={{ 
                    width: '36px', height: '36px', background: 'white', border: 'none', borderRadius: '6px', 
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)', cursor: 'pointer', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}>
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px', stroke: '#1c1917' }}>
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </button>
                  <button style={{ 
                    width: '36px', height: '36px', background: 'white', border: 'none', borderRadius: '6px', 
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)', cursor: 'pointer', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}>
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px', stroke: '#1c1917' }}>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Miembros del Equipo */}
            <div className="card" style={{ gridColumn: 'span 5' }}>
              <div className="card-header" style={{ marginBottom: '24px' }}>
                <div className="card-icon">
                  <svg className="icon" viewBox="0 0 24 24">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="card-title">Miembros del Equipo</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '10px', transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#f5f5f4'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #78716c, #57534e)', border: '2px solid #e7e5e4' }}></div>
                  <div>
                    <p style={{ fontWeight: '700', fontSize: '14px', color: '#1c1917', marginBottom: '2px' }}>Juan Pérez</p>
                    <p style={{ fontSize: '13px', color: '#78716c' }}>Propietario</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '10px', transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#f5f5f4'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #a8a29e, #78716c)', border: '2px solid #e7e5e4' }}></div>
                  <div>
                    <p style={{ fontWeight: '700', fontSize: '14px', color: '#1c1917', marginBottom: '2px' }}>Dra. María López</p>
                    <p style={{ fontSize: '13px', color: '#78716c' }}>Médico Veterinario</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '10px', transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#f5f5f4'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #57534e, #44403c)', border: '2px solid #e7e5e4' }}></div>
                  <div>
                    <p style={{ fontWeight: '700', fontSize: '14px', color: '#1c1917', marginBottom: '2px' }}>Carlos Ruiz</p>
                    <p style={{ fontSize: '13px', color: '#78716c' }}>Administrador</p>
                  </div>
                </div>
              </div>
            </div>

            {/* KPIs */}
            <div className="card" style={{ gridColumn: 'span 12' }}>
              <div className="card-header" style={{ marginBottom: '24px' }}>
                <div className="card-icon">
                  <svg className="icon" viewBox="0 0 24 24">
                    <line x1="18" y1="20" x2="18" y2="10"></line>
                    <line x1="12" y1="20" x2="12" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="14"></line>
                  </svg>
                </div>
                <h3 className="card-title">Indicadores Clave de Rendimiento (KPIs)</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <div>
                      <p className="info-label" style={{ marginBottom: '6px' }}>Mortalidad Mensual</p>
                      <p style={{ fontSize: '32px', fontWeight: '800', color: '#1c1917' }}>1.2%</p>
                    </div>
                    <span style={{ padding: '6px 10px', background: '#e6f4e7', color: '#2E7D32', borderRadius: '20px', fontSize: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg viewBox="0 0 24 24" style={{ width: '14px', height: '14px', stroke: 'currentColor', fill: 'none', strokeWidth: '2' }}>
                        <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
                      </svg>
                      -0.3%
                    </span>
                  </div>
                  <div style={{ height: '48px', display: 'flex', alignItems: 'end', gap: '4px' }}>
                    <div style={{ flex: 1, background: '#d1fae5', height: '40%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#a7f3d0', height: '60%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#6ee7b7', height: '35%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#34d399', height: '50%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#10b981', height: '25%', borderRadius: '4px 4px 0 0' }}></div>
                  </div>
                </div>
                <div style={{ borderLeft: '1px solid #e7e5e4', paddingLeft: '32px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <div>
                      <p className="info-label" style={{ marginBottom: '6px' }}>Ganancia Peso Diaria</p>
                      <p style={{ fontSize: '32px', fontWeight: '800', color: '#1c1917' }}>0.9kg</p>
                    </div>
                    <span style={{ padding: '6px 10px', background: '#e6f4e7', color: '#2E7D32', borderRadius: '20px', fontSize: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg viewBox="0 0 24 24" style={{ width: '14px', height: '14px', stroke: 'currentColor', fill: 'none', strokeWidth: '2' }}>
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      </svg>
                      +0.1kg
                    </span>
                  </div>
                  <div style={{ height: '48px', display: 'flex', alignItems: 'end', gap: '4px' }}>
                    <div style={{ flex: 1, background: '#d1fae5', height: '30%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#a7f3d0', height: '48%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#6ee7b7', height: '62%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#34d399', height: '58%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#10b981', height: '78%', borderRadius: '4px 4px 0 0' }}></div>
                  </div>
                </div>
                <div style={{ borderLeft: '1px solid #e7e5e4', paddingLeft: '32px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <div>
                      <p className="info-label" style={{ marginBottom: '6px' }}>Animales Exportables</p>
                      <p style={{ fontSize: '32px', fontWeight: '800', color: '#1c1917' }}>65%</p>
                    </div>
                    <span style={{ padding: '6px 10px', background: '#f5f5f4', color: '#78716c', borderRadius: '20px', fontSize: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg viewBox="0 0 24 24" style={{ width: '14px', height: '14px', stroke: 'currentColor', fill: 'none', strokeWidth: '2' }}>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                      0%
                    </span>
                  </div>
                  <div style={{ height: '48px', display: 'flex', alignItems: 'end', gap: '4px' }}>
                    <div style={{ flex: 1, background: '#d1fae5', height: '52%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#a7f3d0', height: '56%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#6ee7b7', height: '60%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#34d399', height: '63%', borderRadius: '4px 4px 0 0' }}></div>
                    <div style={{ flex: 1, background: '#10b981', height: '65%', borderRadius: '4px 4px 0 0' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}