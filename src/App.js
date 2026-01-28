// src/App.js
import './App.css';
import { useState } from 'react';

import ChatBotTemplate from './Pantallas/ChatBot/index.jsx';
import ConfiguracionTemplate from './Pantallas/Configuracion/index.jsx'; // ← Agregado
import HistorialTemplate from './Pantallas/Historial/index.jsx';
import PerfilRanchoTemplate from './Pantallas/PerfilRancho/index.jsx';
import NotificacionesTemplate from './Pantallas/Notificaciones/index.jsx';

export default function App() {
  const [currentView, setCurrentView] = useState('chat');

  const navigateTo = (view) => {
    console.log('Navegando a:', view);
    setCurrentView(view);
  };

  return (
    <>
      {currentView === 'chat' && <ChatBotTemplate onNavigate={navigateTo} />}
      {currentView === 'configuracion' && <ConfiguracionTemplate onNavigate={navigateTo} />} {/* ← Agregado */}
      {currentView === 'historial' && <HistorialTemplate onNavigate={navigateTo} />}
      {currentView === 'perfil-rancho' && <PerfilRanchoTemplate onNavigate={navigateTo} />}
      {currentView === 'notificaciones' && <NotificacionesTemplate onNavigate={navigateTo} />}
    </>
  );
}