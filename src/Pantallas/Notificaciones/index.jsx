// src/Pantallas/Notificaciones/index.jsx
import './style.css';
import { useState, useEffect, useRef } from 'react';

export default function NotificacionesTemplate({ onNavigate }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [viewMode, setViewMode] = useState('detailed');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'technical',
      priority: 'critical',
      title: 'Alerta de monitoreo - Corral 3',
      description: 'Se detectó movimiento inusual en el corral 3 durante la última hora. Cámara CAM-03 registro actividad atípica.',
      time: '5 min',
      module: 'monitoreo',
      moduleName: 'Monitoreo',
      animalId: 'GAN-045',
      unread: true,
      grouped: false
    },
    {
      id: 2,
      type: 'audit',
      priority: 'high',
      title: 'Nueva auditoría pendiente',
      description: 'El animal GAN-001 tiene una auditoría programada para mañana a las 10:00 AM.',
      time: '1 h',
      module: 'certificacion',
      moduleName: 'Certificación',
      animalId: 'GAN-001',
      unread: true,
      grouped: false
    },
    {
      id: 3,
      type: 'certification',
      priority: 'normal',
      title: 'Certificado aprobado',
      description: 'El certificado sanitario para GAN-045 ha sido aprobado exitosamente por la autoridad competente.',
      time: '3 h',
      module: 'certificacion',
      moduleName: 'Certificación',
      animalId: 'GAN-045',
      unread: true,
      grouped: false
    },
    {
      id: 4,
      type: 'system',
      priority: 'low',
      title: 'Nuevo pasaporte registrado',
      description: 'Se creó un nuevo pasaporte para el animal GAN-102 en el sistema.',
      time: 'Ayer',
      module: 'pasaportes',
      moduleName: 'Pasaportes',
      animalId: 'GAN-102',
      unread: false,
      grouped: false
    },
    {
      id: 5,
      type: 'certification',
      priority: 'high',
      title: 'Certificado próximo a vencer',
      description: 'El certificado de exportación para GAN-023 vence en 7 días.',
      time: 'Hace 2 días',
      module: 'certificacion',
      moduleName: 'Certificación',
      animalId: 'GAN-023',
      unread: true,
      grouped: false,
      expiryDays: 7,
      expiryProgress: 70
    },
    {
      id: 6,
      type: 'audit',
      priority: 'high',
      title: 'Auditoría completada',
      description: 'La auditoría del animal GAN-045 fue completada con observaciones menores.',
      time: '4 h',
      module: 'certificacion',
      moduleName: 'Certificación',
      animalId: 'GAN-045',
      unread: false,
      grouped: true,
      groupId: 'gan-045-group'
    },
    {
      id: 7,
      type: 'technical',
      priority: 'normal',
      title: 'Evento sanitario registrado',
      description: 'Se registró aplicación de vacuna antiparasitaria para GAN-045.',
      time: '6 h',
      module: 'gemelos',
      moduleName: 'Gemelos',
      animalId: 'GAN-045',
      unread: false,
      grouped: true,
      groupId: 'gan-045-group'
    }
  ]);

  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const overlayRef = useRef(null);

  // Contador de no leídas
  const unreadCount = notifications.filter(n => n.unread).length;

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  // Funciones de notificaciones
  const toggleNotifications = () => {
    setNotificationsOpen(!notificationsOpen);
  };

  const closeNotifications = () => {
    setNotificationsOpen(false);
  };

  const handleNotificationClick = (id) => {
    setNotifications(notifs =>
      notifs.map(n => n.id === id ? { ...n, unread: false } : n)
    );
    closeNotifications();
  };

  const quickAction = (action, id) => {
    if (action === 'view') {
      handleNotificationClick(id);
    } else if (action === 'postpone') {
      console.log('⏰ Notificación pospuesta');
    } else if (action === 'star') {
      console.log('⭐ Notificación marcada como importante');
    }
  };

  const filterNotifications = (filter) => {
    setCurrentFilter(filter);
  };

  const setViewModeHandler = (mode) => {
    setViewMode(mode);
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  const toggleGroup = (groupId) => {
    const newSet = new Set(expandedGroups);
    if (newSet.has(groupId)) {
      newSet.delete(groupId);
    } else {
      newSet.add(groupId);
    }
    setExpandedGroups(newSet);
  };

  // Agrupar notificaciones
  const getGroupedNotifications = () => {
    const filtered = currentFilter === 'all'
      ? notifications
      : notifications.filter(n => n.type === currentFilter);

    const grouped = {};
    const ungrouped = [];

    filtered.forEach(notif => {
      if (notif.grouped && notif.groupId) {
        if (!grouped[notif.groupId]) {
          grouped[notif.groupId] = [];
        }
        grouped[notif.groupId].push(notif);
      } else {
        ungrouped.push(notif);
      }
    });

    return { ungrouped, grouped };
  };

  const { ungrouped, grouped } = getGroupedNotifications();

  // Iconos
  const getNotificationIcon = (type, priority) => {
    const icons = {
      technical: (
        <svg className="icon" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M12 5v2M12 17v2M5 12h2M17 12h2" opacity="0.5"></path>
        </svg>
      ),
      audit: (
        <svg className="icon" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
          <path d="M9 11l3 3L22 4"></path>
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          <circle cx="12" cy="8" r="2" opacity="0.5"></circle>
        </svg>
      ),
      certification: (
        <svg className="icon" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
          <path d="M12 22c5.5 0 10-4.5 10-10" opacity="0.3"></path>
        </svg>
      ),
      system: (
        <svg className="icon" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
      )
    };
    return icons[type] || icons.system;
  };

  const createExpiryProgress = (days, progress) => {
    let fillClass = '';
    if (progress <= 50) fillClass = 'critical';
    else if (progress <= 75) fillClass = 'warning';

    return (
      <div className="expiry-progress">
        <div className="progress-bar">
          <div className={`progress-fill ${fillClass}`} style={{ width: `${100 - progress}%` }}></div>
        </div>
        <span className="progress-label">{days}d</span>
      </div>
    );
  };

  return (
    <>
      {/* Overlay */}
      {notificationsOpen && (
        <div
          ref={overlayRef}
          className="notification-overlay active"
          onClick={closeNotifications}
        ></div>
      )}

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
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <span>Chat</span>
            </div>
            <div className="menu-item" onClick={() => onNavigate('configuracion')}>
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              <span>Pasaportes</span>
            </div>
            <div className="menu-item" onClick={() => onNavigate('configuracion')}>
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>Gemelos</span>
            </div>
            <div className="menu-item" onClick={() => onNavigate('configuracion')}>
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <span>Monitoreo</span>
            </div>
            <div className="menu-item" onClick={() => onNavigate('configuracion')}>
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <span>Certificación</span>
            </div>
            <div className="menu-item" onClick={() => onNavigate('configuracion')}>
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
              <span>Verificación</span>
            </div>
            <div className="menu-item" onClick={() => onNavigate('historial')}>
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            <div className="top-bar-left" onClick={() => onNavigate('perfil-rancho')}>
              <div className="top-logo">REB</div>
              <span className="top-title">Rancho El Búfalo Dorado</span>
            </div>
            <button className="notification-btn" onClick={toggleNotifications}>
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              {unreadCount > 0 && (
                <span className="notification-badge pulse">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>
          </div>

          <div className="chat-area">
            <div className="empty-state">
              <h2>Bienvenido a GandIA 7</h2>
              <p>Soy tu asistente inteligente para la gestión ganadera, puedes pregúntame sobre pasaportes, certificaciones, monitoreo de ganado y más.</p>
            </div>
          </div>

          <div className="input-container">
            <div className="input-wrapper">
              <textarea
                className="input-box"
                placeholder="Escribe tu mensaje..."
                rows="1"
              />
              <button className="mic-btn">
                <svg className="icon" viewBox="0 0 24 24">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                  <line x1="12" y1="19" x2="12" y2="23"></line>
                  <line x1="8" y1="23" x2="16" y2="23"></line>
                </svg>
              </button>
              <button className="send-btn">
                <svg className="icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* PANEL DE NOTIFICACIONES */}
      {notificationsOpen && (
        <div className="notification-panel open">
          <div className="notification-header">
            <div className="notification-header-left">
              <span className="notification-title">Notificaciones</span>
              <button
                className={`audio-toggle ${audioEnabled ? 'active' : ''}`}
                onClick={toggleAudio}
              >
                <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <path
                    d="M19.07 4.93a10 10 0 0 1 0 14.14"
                    style={{ display: audioEnabled ? 'block' : 'none' }}
                  ></path>
                  <path
                    d="M15.54 8.46a5 5 0 0 1 0 7.07"
                    style={{ display: audioEnabled ? 'block' : 'none' }}
                  ></path>
                </svg>
              </button>
            </div>
            <div className="view-mode-toggle">
              <button
                className={`view-mode-btn ${viewMode === 'detailed' ? 'active' : ''}`}
                onClick={() => setViewModeHandler('detailed')}
              >
                <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                  <rect x="3" y="3" width="7" height="7"></rect>
                  <rect x="14" y="3" width="7" height="7"></rect>
                  <rect x="14" y="14" width="7" height="7"></rect>
                  <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
              </button>
              <button
                className={`view-mode-btn ${viewMode === 'compact' ? 'active' : ''}`}
                onClick={() => setViewModeHandler('compact')}
              >
                <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                  <line x1="8" y1="6" x2="21" y2="6"></line>
                  <line x1="8" y1="12" x2="21" y2="12"></line>
                  <line x1="8" y1="18" x2="21" y2="18"></line>
                  <line x1="3" y1="6" x2="3.01" y2="6"></line>
                  <line x1="3" y1="12" x2="3.01" y2="12"></line>
                  <line x1="3" y1="18" x2="3.01" y2="18"></line>
                </svg>
              </button>
            </div>
            <button className="notification-close" onClick={closeNotifications}>
              <svg className="icon" viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className="notification-tabs">
            {['all', 'technical', 'audit', 'certification'].map((filter) => (
              <button
                key={filter}
                className={`notification-tab ${currentFilter === filter ? 'active' : ''}`}
                onClick={() => filterNotifications(filter)}
              >
                {filter === 'all' && 'Todas'}
                {filter === 'technical' && 'Técnicas'}
                {filter === 'audit' && 'Auditoría'}
                {filter === 'certification' && 'Certificación'}
              </button>
            ))}
          </div>

          <div className={`notification-list ${viewMode === 'compact' ? 'compact' : ''}`}>
            {/* Notificaciones no agrupadas */}
            {ungrouped.map((notif) => (
              <div
                key={notif.id}
                className={`notification-item ${notif.priority} ${notif.unread ? 'unread' : ''}`}
                onClick={() => handleNotificationClick(notif.id)}
              >
                <div className="notification-item-header">
                  <div className={`notification-icon ${notif.priority}`}>
                    {getNotificationIcon(notif.type, notif.priority)}
                  </div>
                  <div className="notification-content">
                    <div className="notification-item-title">
                      {notif.unread && <span className="unread-dot"></span>}
                      {notif.title}
                      {notif.animalId && <span className="animal-id">{notif.animalId}</span>}
                    </div>
                    <div className="notification-item-desc">{notif.description}</div>
                    <div className="notification-meta">
                      <div className="notification-item-time">
                        <svg className="time-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        {notif.time}
                      </div>
                      <span className={`notification-module-badge ${notif.module}`}>
                        {notif.moduleName}
                      </span>
                    </div>
                    {notif.expiryDays && createExpiryProgress(notif.expiryDays, notif.expiryProgress)}
                  </div>
                </div>
                <div className="quick-actions">
                  <button
                    className="quick-action-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      quickAction('view', notif.id);
                    }}
                  >
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '14px', height: '14px' }}>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    Revisar
                  </button>
                  <button
                    className="quick-action-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      quickAction('postpone', notif.id);
                    }}
                  >
                    <svg className="icon" viewBox="0 0 24 24" style={{ width: '14px', height: '14px' }}>
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    Posponer
                  </button>
                </div>
              </div>
            ))}

            {/* Grupos */}
            {Object.keys(grouped).map((groupId) => {
              const groupNotifs = grouped[groupId];
              const animalId = groupNotifs[0]?.animalId || '';
              const count = groupNotifs.length;
              const isExpanded = expandedGroups.has(groupId);

              return (
                <div key={groupId} className="notification-group">
                  <div
                    className="notification-group-header"
                    onClick={() => toggleGroup(groupId)}
                  >
                    <div className="group-title">
                      <svg className="icon" viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
                        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                      </svg>
                      {count} eventos para {animalId}
                      <span className="group-count">{count}</span>
                    </div>
                    <svg
                      className={`group-expand-icon ${isExpanded ? 'expanded' : ''}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                  {isExpanded && (
                    <div className="notification-group-items">
                      {groupNotifs.map((notif) => (
                        <div
                          key={notif.id}
                          className={`notification-item ${notif.priority} ${notif.unread ? 'unread' : ''}`}
                          onClick={() => handleNotificationClick(notif.id)}
                        >
                          <div className="notification-item-header">
                            <div className={`notification-icon ${notif.priority}`}>
                              {getNotificationIcon(notif.type, notif.priority)}
                            </div>
                            <div className="notification-content">
                              <div className="notification-item-title">
                                {notif.unread && <span className="unread-dot"></span>}
                                {notif.title}
                                {notif.animalId && <span className="animal-id">{notif.animalId}</span>}
                              </div>
                              <div className="notification-item-desc">{notif.description}</div>
                              <div className="notification-meta">
                                <div className="notification-item-time">
                                  <svg className="time-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polyline points="12 6 12 12 16 14"></polyline>
                                  </svg>
                                  {notif.time}
                                </div>
                                <span className={`notification-module-badge ${notif.module}`}>
                                  {notif.moduleName}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="quick-actions">
                            <button
                              className="quick-action-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                quickAction('view', notif.id);
                              }}
                            >
                              <svg className="icon" viewBox="0 0 24 24" style={{ width: '14px', height: '14px' }}>
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                              </svg>
                              Revisar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Empty state */}
            {ungrouped.length === 0 && Object.keys(grouped).length === 0 && (
              <div className="notification-empty">
                <div className="notification-empty-icon">
                  <svg className="ranch-illustration" viewBox="0 0 120 120" fill="none">
                    <rect x="20" y="50" width="80" height="40" rx="4" stroke="#78716c" strokeWidth="2" fill="none"/>
                    <path d="M20 50L60 30L100 50" stroke="#78716c" strokeWidth="2" fill="none"/>
                    <circle cx="60" cy="70" r="8" fill="#78716c" opacity="0.3"/>
                    <rect x="50" y="80" width="20" height="10" fill="#78716c" opacity="0.3"/>
                  </svg>
                  <svg className="cow-illustration" viewBox="0 0 40 40" fill="none">
                    <ellipse cx="20" cy="25" rx="12" ry="8" fill="#78716c" opacity="0.4"/>
                    <circle cx="20" cy="15" r="6" fill="#78716c" opacity="0.4"/>
                    <circle cx="18" cy="14" r="1.5" fill="#1c1917"/>
                    <circle cx="22" cy="14" r="1.5" fill="#1c1917"/>
                  </svg>
                  <div className="grass-animation">
                    <div className="grass-blade"></div>
                    <div className="grass-blade"></div>
                    <div className="grass-blade"></div>
                    <div className="grass-blade"></div>
                  </div>
                </div>
                <div className="notification-empty-title">Todo está en orden</div>
                <p className="notification-empty-text">No hay notificaciones en esta categoría. Tu rancho está funcionando sin problemas.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}