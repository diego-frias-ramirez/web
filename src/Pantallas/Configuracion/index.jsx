// src/Pantallas/Configuracion/index.jsx
import './style.css';
import { useState, useEffect, useRef } from 'react';

export default function ConfiguracionTemplate({ onNavigate }) {
  const [activeSection, setActiveSection] = useState('profile');
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('light');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const saveBarRef = useRef(null);

  // Cargar tema guardado
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setSelectedTheme(savedTheme);
    if (savedTheme === 'dark' || (savedTheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.body.classList.add('dark-theme');
    }
  }, []);

  // Mostrar sección
  const showSection = (sectionId) => {
    setActiveSection(sectionId);
    // Actualizar clase activa en navegación
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    const activeNavItem = Array.from(document.querySelectorAll('.nav-item')).find(item =>
      item.textContent.trim().includes(
        sectionId === 'profile' ? 'Perfil' :
        sectionId === 'notifications' ? 'Notificaciones' :
        sectionId === 'appearance' ? 'Apariencia' :
        sectionId === 'security' ? 'Seguridad' :
        sectionId === 'assistant' ? 'Asistente' : 'Accesibilidad'
      )
    );
    if (activeNavItem) activeNavItem.classList.add('active');

    // Scroll to top
    const mainContent = document.querySelector('.main-content');
    if (mainContent) mainContent.scrollTop = 0;
  };

  // Marcar cambios
  const markChanged = () => {
    setHasChanges(true);
    if (saveBarRef.current) {
      saveBarRef.current.classList.add('active');
    }
  };

  // Guardar cambios
  const saveChanges = () => {
    setTimeout(() => {
      setHasChanges(false);
      if (saveBarRef.current) {
        saveBarRef.current.classList.remove('active');
      }
      alert('Cambios guardados exitosamente');
    }, 500);
  };

  // Descartar cambios
  const discardChanges = () => {
    if (window.confirm('¿Estás seguro de que deseas descartar los cambios?')) {
      setHasChanges(false);
      if (saveBarRef.current) {
        saveBarRef.current.classList.remove('active');
      }
      window.location.reload();
    }
  };

  // Seleccionar tema
  const selectTheme = (element, theme) => {
    document.querySelectorAll('.theme-option').forEach(option => {
      option.classList.remove('active');
    });
    element.classList.add('active');

    setSelectedTheme(theme);
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else if (theme === 'light') {
      document.body.classList.remove('dark-theme');
    } else {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
    }
    markChanged();
  };

  // Cambiar tamaño de fuente
  const handleSetFontSize = (size, event) => {
    document.querySelectorAll('[data-font-size]').forEach(btn => {
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-secondary');
    });
    event.currentTarget.classList.remove('btn-secondary');
    event.currentTarget.classList.add('btn-primary');

    const helper = document.querySelector('.form-helper');
    if (helper) {
      helper.textContent = `Tamaño actual: ${size}px`;
    }
    markChanged();
  };

  // Volver al chat
  const goToChat = () => {
    if (hasChanges) {
      if (window.confirm('Tienes cambios sin guardar. ¿Deseas continuar?')) {
        onNavigate('chat');
      }
    } else {
      onNavigate('chat');
    }
  };

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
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
            <span className="page-title">Configuraciones</span>
          </div>
          <button className="notification-btn" onClick={() => onNavigate('notificaciones')}>
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </button>
        </div>

        <div className="settings-container">
          <div className="settings-nav">
            <div className="settings-nav-sticky">
              <div className="nav-section">
                <div
                  className={`nav-item ${activeSection === 'profile' ? 'active' : ''}`}
                  onClick={() => showSection('profile')}
                >
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>Perfil Personal</span>
                </div>
                <div
                  className={`nav-item ${activeSection === 'notifications' ? 'active' : ''}`}
                  onClick={() => showSection('notifications')}
                >
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  <span>Notificaciones</span>
                </div>
                <div
                  className={`nav-item ${activeSection === 'appearance' ? 'active' : ''}`}
                  onClick={() => showSection('appearance')}
                >
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                  </svg>
                  <span>Apariencia</span>
                </div>
                <div
                  className={`nav-item ${activeSection === 'security' ? 'active' : ''}`}
                  onClick={() => showSection('security')}
                >
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  <span>Seguridad</span>
                </div>
                <div
                  className={`nav-item ${activeSection === 'assistant' ? 'active' : ''}`}
                  onClick={() => showSection('assistant')}
                >
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                  <span>Asistente IA</span>
                </div>
                <div
                  className={`nav-item ${activeSection === 'accessibility' ? 'active' : ''}`}
                  onClick={() => showSection('accessibility')}
                >
                  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                    <line x1="9" y1="9" x2="9.01" y2="9"></line>
                    <line x1="15" y1="9" x2="15.01" y2="9"></line>
                  </svg>
                  <span>Accesibilidad</span>
                </div>
              </div>
            </div>
          </div>

          <div className="settings-content">
            {/* PERFIL PERSONAL */}
            <div className={`section-panel ${activeSection === 'profile' ? 'active' : ''}`} id="profile">
              <div className="card">
                <div className="card-title">Perfil Personal</div>
                <div className="card-description">Administra tu información personal y de contacto</div>
                <div className="profile-photo-section">
                  <div className="profile-photo">JP</div>
                  <div className="photo-actions">
                    <button className="btn btn-secondary" onClick={markChanged}>
                      <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                        <circle cx="12" cy="13" r="4"></circle>
                      </svg>
                      Cambiar foto
                    </button>
                    <button className="btn btn-secondary" onClick={markChanged}>Eliminar foto</button>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Nombre completo</label>
                  <input type="text" className="form-input" defaultValue="Jorge Paredes Ortega" onChange={markChanged} />
                </div>
                <div className="form-group">
                  <label className="form-label">Correo electrónico</label>
                  <input type="email" className="form-input" defaultValue="Jorge@ranchoelbufalo.com" onChange={markChanged} />
                  <p className="form-helper">Este correo se usa para iniciar sesión y recibir notificaciones</p>
                </div>
                <div className="form-group">
                  <label className="form-label">Teléfono</label>
                  <input type="tel" className="form-input" defaultValue="+52 618 123 4567" onChange={markChanged} />
                </div>
                <div className="form-group">
                  <label className="form-label">Rol en el sistema</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="badge">Propietario</span>
                    <p className="form-helper" style={{ margin: 0 }}>No puedes modificar tu rol</p>
                  </div>
                </div>
                <div className="divider"></div>
                <button className="btn btn-primary" onClick={saveChanges}>Guardar cambios</button>
              </div>
            </div>

            {/* NOTIFICACIONES */}
            <div className={`section-panel ${activeSection === 'notifications' ? 'active' : ''}`} id="notifications">
              <div className="card">
                <div className="card-title">Preferencias de Notificaciones</div>
                <div className="card-description">Controla cómo y cuándo recibes notificaciones del sistema</div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Tipos de eventos</h3>
                {['Alertas técnicas', 'Auditorías', 'Certificaciones', 'Notificaciones del sistema', 'Menciones en chat'].map((item, i) => (
                  <div className="toggle-row" key={i}>
                    <div className="toggle-info">
                      <h4>{item}</h4>
                      <p>{item === 'Alertas técnicas' ? 'Eventos de monitoreo, cámaras y drones' :
                           item === 'Auditorías' ? 'Actualizaciones de procesos de auditoría' :
                           item === 'Certificaciones' ? 'Estado de certificaciones y renovaciones' :
                           item === 'Notificaciones del sistema' ? 'Actualizaciones y mantenimiento' :
                           'Cuando alguien te menciona en una conversación'}</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked={item !== 'Notificaciones del sistema'} onChange={markChanged} />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                ))}
                <div className="divider"></div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Canales de entrega</h3>
                {['Notificaciones push', 'Correo electrónico', 'SMS (opcional)'].map((item, i) => (
                  <div className="toggle-row" key={i}>
                    <div className="toggle-info">
                      <h4>{item}</h4>
                      <p>{item === 'Notificaciones push' ? 'Recibir notificaciones en el navegador' :
                           item === 'Correo electrónico' ? 'Recibir notificaciones por email' :
                           'Solo para alertas críticas'}</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked={item !== 'SMS (opcional)'} onChange={markChanged} />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                ))}
                <div className="divider"></div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Horario</h3>
                <div className="form-group">
                  <label className="form-label">No molestar</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <p className="form-helper" style={{ marginBottom: '8px' }}>Desde</p>
                      <input type="time" className="form-input" defaultValue="22:00" onChange={markChanged} />
                    </div>
                    <div>
                      <p className="form-helper" style={{ marginBottom: '8px' }}>Hasta</p>
                      <input type="time" className="form-input" defaultValue="07:00" onChange={markChanged} />
                    </div>
                  </div>
                </div>
                <div className="divider"></div>
                <button className="btn btn-primary" onClick={saveChanges}>Guardar cambios</button>
              </div>
            </div>

            {/* APARIENCIA */}
            <div className={`section-panel ${activeSection === 'appearance' ? 'active' : ''}`} id="appearance">
              <div className="card">
                <div className="card-title">Apariencia y Personalización</div>
                <div className="card-description">Personaliza la interfaz según tus preferencias</div>
                <div className="form-group">
                  <label className="form-label">Tema</label>
                  <div className="theme-selector">
                    {[
                      { id: 'light', label: 'Claro', icon: 'sun' },
                      { id: 'dark', label: 'Oscuro', icon: 'moon' },
                      { id: 'auto', label: 'Automático', icon: 'auto' }
                    ].map((theme) => (
                      <div
                        key={theme.id}
                        className={`theme-option ${selectedTheme === theme.id ? 'active' : ''}`}
                        onClick={(e) => selectTheme(e.currentTarget, theme.id)}
                      >
                        <div className="theme-icon">
                          {theme.icon === 'sun' && (
                            <svg viewBox="0 0 24 24" style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="5"></circle>
                              <line x1="12" y1="1" x2="12" y2="3"></line>
                              <line x1="12" y1="21" x2="12" y2="23"></line>
                              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                              <line x1="1" y1="12" x2="3" y2="12"></line>
                              <line x1="21" y1="12" x2="23" y2="12"></line>
                              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                            </svg>
                          )}
                          {theme.icon === 'moon' && (
                            <svg viewBox="0 0 24 24" style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                            </svg>
                          )}
                          {theme.icon === 'auto' && (
                            <svg viewBox="0 0 24 24" style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                              <line x1="9" y1="3" x2="9" y2="21"></line>
                            </svg>
                          )}
                        </div>
                        <div className="theme-label">{theme.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Idioma</label>
                  <select className="form-select" defaultValue="es" onChange={markChanged}>
                    <option value="es">Español</option>
                    <option value="en">English</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Formato de fecha</label>
                  <div className="radio-group">
                    <div className="radio-option">
                      <input type="radio" name="dateFormat" value="dd/mm/yyyy" onChange={markChanged} />
                      <label>DD/MM/YYYY (ej. 23/01/2026)</label>
                    </div>
                    <div className="radio-option">
                      <input type="radio" name="dateFormat" value="mm/dd/yyyy" defaultChecked onChange={markChanged} />
                      <label>MM/DD/YYYY (ej. 01/23/2026)</label>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Unidades de medida</label>
                  <div className="radio-group">
                    <div className="radio-option">
                      <input type="radio" name="units" value="metric" defaultChecked onChange={markChanged} />
                      <label>Kilogramos / Hectáreas</label>
                    </div>
                    <div className="radio-option">
                      <input type="radio" name="units" value="imperial" onChange={markChanged} />
                      <label>Libras / Acres</label>
                    </div>
                  </div>
                </div>
                <div className="divider"></div>
                <button className="btn btn-primary" onClick={saveChanges}>Guardar cambios</button>
              </div>
            </div>

            {/* SEGURIDAD */}
            <div className={`section-panel ${activeSection === 'security' ? 'active' : ''}`} id="security">
              <div className="card">
                <div className="card-title">Seguridad y Privacidad</div>
                <div className="card-description">Protege tu cuenta y administra tu privacidad</div>
                <div className="form-group">
                  <label className="form-label">Contraseña</label>
                  <button className="btn btn-secondary" style={{ width: 'fit-content' }} onClick={markChanged}>
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    Cambiar contraseña
                  </button>
                  <p className="form-helper">Última actualización: 15 ene 2026</p>
                </div>
                <div className="divider"></div>
                <div className="form-group">
                  <div className="toggle-row" style={{ padding: 0, border: 'none' }}>
                    <div className="toggle-info">
                      <h4>Autenticación de dos factores</h4>
                      <p>Agrega una capa extra de seguridad a tu cuenta</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" onChange={markChanged} />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
                <div className="divider"></div>
                <div className="form-group">
                  <label className="form-label">Sesiones activas</label>
                  <p className="form-helper" style={{ marginBottom: '16px' }}>Administra los dispositivos donde tienes sesión iniciada</p>
                  <div className="session-card">
                    <div className="session-info">
                      <div className="session-icon">
                        <svg viewBox="0 0 24 24" style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                          <line x1="8" y1="21" x2="16" y2="21"></line>
                          <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                      </div>
                      <div className="session-details">
                        <h4>Chrome - Windows</h4>
                        <p>Victoria de Durango, Durango, MX</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <div className="session-status">
                        <span className="status-dot"></span>
                        Activa ahora
                      </div>
                      <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={markChanged}>Cerrar sesión</button>
                    </div>
                  </div>
                  <div className="session-card">
                    <div className="session-info">
                      <div className="session-icon">
                        <svg viewBox="0 0 24 24" style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                          <line x1="12" y1="18" x2="12.01" y2="18"></line>
                        </svg>
                      </div>
                      <div className="session-details">
                        <h4>Safari - iPhone</h4>
                        <p>Última actividad: Hace 2 horas</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={markChanged}>Cerrar sesión</button>
                    </div>
                  </div>
                  <button className="btn btn-danger" style={{ marginTop: '16px', width: 'fit-content' }} onClick={markChanged}>
                    Cerrar todas las sesiones
                  </button>
                </div>
              </div>
            </div>

            {/* ASISTENTE IA */}
            <div className={`section-panel ${activeSection === 'assistant' ? 'active' : ''}`} id="assistant">
              <div className="card">
                <div className="card-title">Configuración del Asistente IA</div>
                <div className="card-description">Personaliza cómo interactúas con el asistente inteligente</div>
                <div className="form-group">
                  <label className="form-label">Nivel de detalle en respuestas</label>
                  <div className="radio-group">
                    <div className="radio-option">
                      <input type="radio" name="detail" value="concise" onChange={markChanged} />
                      <label>Conciso - Respuestas breves y directas</label>
                    </div>
                    <div className="radio-option">
                      <input type="radio" name="detail" value="balanced" defaultChecked onChange={markChanged} />
                      <label>Balanceado - Información completa sin excesos</label>
                    </div>
                    <div className="radio-option">
                      <input type="radio" name="detail" value="detailed" onChange={markChanged} />
                      <label>Detallado - Explicaciones completas y contexto adicional</label>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Tono de conversación</label>
                  <div className="radio-group">
                    <div className="radio-option">
                      <input type="radio" name="tone" value="professional" defaultChecked onChange={markChanged} />
                      <label>Profesional - Formal y técnico</label>
                    </div>
                    <div className="radio-option">
                      <input type="radio" name="tone" value="casual" onChange={markChanged} />
                      <label>Casual - Amigable y cercano</label>
                    </div>
                  </div>
                </div>
                <div className="divider"></div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Funciones</h3>
                {['Sugerencias automáticas', 'Recordatorios inteligentes', 'Mantener historial de conversaciones'].map((item, i) => (
                  <div className="toggle-row" key={i}>
                    <div className="toggle-info">
                      <h4>{item}</h4>
                      <p>{item === 'Sugerencias automáticas' ? 'El asistente te sugerirá acciones relevantes' :
                           item === 'Recordatorios inteligentes' ? 'Recibir recordatorios basados en el contexto' :
                           'Guardar todas las conversaciones para referencia futura'}</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked onChange={markChanged} />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                ))}
                <div className="divider"></div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Datos del chat</h3>
                <div style={{ background: '#f5f5f4', padding: '20px', borderRadius: '10px', marginBottom: '16px' }}>
                  <p style={{ fontSize: '14px', color: '#78716c', marginBottom: '4px' }}>Total de conversaciones guardadas</p>
                  <p style={{ fontSize: '28px', fontWeight: '700', color: '#1c1917' }}>127</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button className="btn btn-secondary" onClick={markChanged}>
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Exportar historial
                  </button>
                  <button className="btn btn-secondary" onClick={markChanged}>
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                    Limpiar historial
                  </button>
                </div>
                <div className="divider"></div>
                <button className="btn btn-primary" onClick={saveChanges}>Guardar cambios</button>
              </div>
            </div>

            {/* ACCESIBILIDAD */}
            <div className={`section-panel ${activeSection === 'accessibility' ? 'active' : ''}`} id="accessibility">
              <div className="card">
                <div className="card-title">Accesibilidad</div>
                <div className="card-description">Ajusta la interfaz para mejorar tu experiencia</div>
                <div className="form-group">
                  <label className="form-label">Tamaño de texto</label>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {[12, 14, 16, 18, 20].map((size) => (
                      <button
                        key={size}
                        data-font-size={size}
                        className={`btn ${size === 16 ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ width: '48px', height: '48px', padding: 0, fontSize: `${size}px` }}
                        onClick={(e) => handleSetFontSize(size, e)}
                      >
                        A
                      </button>
                    ))}
                    <span style={{ fontSize: '14px', color: '#78716c' }}>Tamaño actual: 16px</span>
                  </div>
                </div>
                <div className="divider"></div>
                {['Contraste alto', 'Reducir movimiento'].map((item, i) => (
                  <div className="toggle-row" key={i}>
                    <div className="toggle-info">
                      <h4>{item}</h4>
                      <p>{item === 'Contraste alto' ? 'Aumenta el contraste para mejorar la legibilidad' : 'Minimiza animaciones y transiciones'}</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" onChange={markChanged} />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                ))}
                <div className="divider"></div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Navegación</h3>
                {['Atajos de teclado', 'Navegación por voz'].map((item, i) => (
                  <div className="toggle-row" key={i}>
                    <div className="toggle-info">
                      <h4>{item}</h4>
                      <p>{item === 'Atajos de teclado' ? 'Habilita navegación rápida con el teclado' : 'Controla la interfaz con comandos de voz'}</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked={item === 'Atajos de teclado'} onChange={markChanged} />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                ))}
                <div className="divider"></div>
                <button className="btn btn-primary" onClick={saveChanges}>Guardar cambios</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SAVE BAR — ajustado al ancho del sidebar */}
      <div 
        className="save-bar" 
        ref={saveBarRef} 
        id="saveBar"
        style={{ left: isSidebarCollapsed ? '72px' : '260px' }}
      >
        <span className="save-bar-text">Tienes cambios sin guardar</span>
        <div className="save-bar-actions">
          <button className="btn btn-secondary" onClick={discardChanges}>Descartar</button>
          <button className="btn btn-primary" onClick={saveChanges}>Guardar cambios</button>
        </div>
      </div>
    </div>
  );
}