// src/Pantallas/Historial/index.jsx
import './style.css';
import { useState } from 'react';

export default function HistorialTemplate({ onNavigate }) {
  const [viewMode, setViewMode] = useState('list');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const historyItems = [
    {
      id: 1,
      title: 'Solicitud pasaporte ternera #347',
      preview: 'Ternera hembra nacida 12/10/2025. Madre #189, padre #056. Vacunación aftosa al día. Adjunto foto de arete y acta de nacimiento. Pendiente trámite SENASICA.',
      date: '15 ene 2026 • 14:22',
      messages: 8,
      status: 'Pendiente',
      category: 'Pasaportes',
      categoryColor: '#3b82f6'
    },
    {
      id: 2,
      title: 'Alerta de monitoreo - Corral 5',
      preview: 'Detección de movimiento inusual durante la noche. Cámara CAM-05 registró actividad sospechosa.',
      date: '14 ene 2026 • 03:15',
      messages: 3,
      status: 'Resuelto',
      category: 'Monitoreo',
      categoryColor: '#ef4444'
    },
    {
      id: 3,
      title: 'Certificación sanitaria - Lote A23',
      preview: 'Certificado emitido para exportación a EU. Documento adjunto en sistema.',
      date: '12 ene 2026 • 10:45',
      messages: 5,
      status: 'Completado',
      category: 'Certificación',
      categoryColor: '#10b981'
    },
    {
      id: 4,
      title: 'Verificación de gemelos - GAN-089',
      preview: 'Se confirmó nacimiento de gemelos en el rancho. Registro actualizado en el sistema.',
      date: '10 ene 2026 • 09:30',
      messages: 2,
      status: 'Completado',
      category: 'Gemelos',
      categoryColor: '#8b5cf6'
    }
  ];

  const filteredItems = activeFilter === 'Todos'
    ? historyItems
    : historyItems.filter(item => item.category === activeFilter);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleViewChange = (mode) => {
    setViewMode(mode);
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className="container">
      {/* SIDEBAR */}
      <div className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-circle" onClick={toggleSidebar}>
            <svg 
              className="main-icon"
              viewBox="0 0 24 24" 
              width="22" 
              height="22" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
            <svg 
              className="expand-icon"
              viewBox="0 0 24 24" 
              width="18" 
              height="18" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
          </div>
          <span className="project-name">Gandia 7</span>
          <div className="sidebar-toggle" onClick={toggleSidebar}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
          </div>
        </div>

        <div className="sidebar-menu">
          <div className="menu-item" onClick={() => onNavigate('chat')}>
            <svg className="menu-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>Chat</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
            <span>Pasaportes</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Gemelos</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            <span>Monitoreo</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span>Certificación</span>
          </div>
          <div className="menu-item" onClick={() => onNavigate('configuracion')}>
            <svg className="menu-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 11l3 3L22 4"></path>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
            </svg>
            <span>Verificación</span>
          </div>
          <div className="menu-item active">
            <svg className="menu-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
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
        <div className="header">
          <div className="title">Historial de conversaciones</div>
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => handleViewChange('list')}
            >
              Lista
            </button>
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => handleViewChange('grid')}
            >
              Tarjetas
            </button>
          </div>
        </div>

        <div className="search-section">
          <div className="search-bar">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="#78716c" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Buscar por ternera, lote, pasaporte, fecha..."
            />
          </div>

          <div className="filters">
            {['Todos', 'Pasaportes', 'Monitoreo', 'Certificación', 'Gemelos'].map((filter) => (
              <div
                key={filter}
                className={`chip ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => handleFilterClick(filter)}
              >
                {filter}
              </div>
            ))}
          </div>
        </div>

        {viewMode === 'list' && (
          <div className="history-list">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <div key={item.id} className="history-item">
                  <div className="category-indicator" style={{ backgroundColor: item.categoryColor }}></div>
                  <div className="item-content">
                    <div className="item-title">{item.title}</div>
                    <div className="item-preview">{item.preview}</div>
                    <div className="item-meta">
                      <span>{item.date}</span>
                      <span>{item.messages} mensajes</span>
                      <span style={{ color: item.status === 'Pendiente' ? '#ef4444' : '#10b981' }}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state" style={{ textAlign: 'center', marginTop: '40px' }}>
                <p>No hay resultados para "{activeFilter}".</p>
              </div>
            )}
          </div>
        )}

        {viewMode === 'grid' && (
          <div className="history-grid">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <div key={item.id} className="card">
                  <div className="category-indicator" style={{ backgroundColor: item.categoryColor }}></div>
                  <div className="card-title">{item.title}</div>
                  <div className="card-preview">{item.preview}</div>
                  <div className="item-meta" style={{ marginTop: '12px' }}>
                    <span>{item.date}</span>
                    <span>{item.messages} mensajes</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state" style={{ textAlign: 'center', marginTop: '40px' }}>
                <p>No hay resultados para "{activeFilter}".</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}