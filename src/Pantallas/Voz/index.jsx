// src/Pantallas/Voz/index.jsx
import './style.css';
import { useState, useEffect, useRef } from 'react';

export default function VozTemplate({ onNavigate }) {

  const [isListening, setIsListening] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [status, setStatus] = useState('');
  const [transcription, setTranscription] = useState('Esperando tu voz...');
  const [response, setResponse] = useState('Aún no hay respuesta');
  const [showSummary, setShowSummary] = useState(false);
  const [isTranscriptionEmpty, setIsTranscriptionEmpty] = useState(true);
  const [isResponseEmpty, setIsResponseEmpty] = useState(true);

  const orbRef = useRef(null);

  // Auto-start listening on load
  useEffect(() => {
    const timer = setTimeout(() => {
      startListening();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const startListening = () => {
    if (isPaused) return;
    
    setIsListening(true);
    setStatus('Escuchando...');
    setIsTranscriptionEmpty(false);
    
    // Simulate transcription
    const transcriptionTimer = setTimeout(() => {
      setTranscription('Necesito registrar un nuevo pasaporte para un becerro que acaba de nacer...');
      
      // Processing state
      const processingTimer = setTimeout(() => {
        setStatus('Procesando...');
        
        // Speaking state
        const speakingTimer = setTimeout(() => {
          setStatus('Gandia está hablando...');
          setResponse('Perfecto. Vamos a registrar el pasaporte del becerro. ¿Cuál es el ID oficial del animal o el número de arete?');
          setIsResponseEmpty(false);
          
          // Back to idle
          const idleTimer = setTimeout(() => {
            setStatus('');
            setIsListening(false);
          }, 3000);
          
          return () => clearTimeout(idleTimer);
        }, 2000);
        
        return () => clearTimeout(speakingTimer);
      }, 2000);
      
      return () => clearTimeout(processingTimer);
    }, 2000);
    
    return () => clearTimeout(transcriptionTimer);
  };

  const stopListening = () => {
    setIsListening(false);
    setStatus('');
  };

  const toggleListening = () => {
    if (isPaused) return;
    
    if (!isListening) {
      startListening();
    } else {
      stopListening();
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    
    if (!isPaused) {
      setStatus('Conversación en pausa');
      stopListening();
    } else {
      setStatus('');
    }
  };

  const copySummary = () => {
    const summaryText = `RESUMEN DE CONVERSACIÓN - GANDIA

Tu solicitud:
Necesito registrar un nuevo pasaporte para un becerro que acaba de nacer

Respuesta de Gandia:
Perfecto. Vamos a registrar el pasaporte del becerro. ¿Cuál es el ID oficial del animal o el número de arete?

Estado actual:
Esperando información del ID oficial del animal para continuar con el registro del pasaporte

Próximos pasos:
• Proporcionar ID oficial del becerro
• Completar datos del pasaporte
• Adjuntar documentación requerida`;

    navigator.clipboard.writeText(summaryText).then(() => {
      alert('✓ Resumen copiado al portapapeles');
    });
  };

  const sendToChat = () => {
    alert('✓ Resumen enviado al chat principal\n\nPodrás continuar la conversación en el chat de texto.');
    setShowSummary(false);
  };

  const closeVoice = () => {
    console.log('Cerrando modo voz...');
    onNavigate('chat');
  };

  return (
    <div className="main-wrapper">
      {/* Left Panel - Transcription */}
      <div className="left-panel">
        <div className="transcription">
          <div className="transcription-label">Tu mensaje</div>
          <div className={`transcription-text ${isTranscriptionEmpty ? 'empty' : ''}`}>
            {transcription}
          </div>
        </div>
      </div>

      {/* Center - Voice Control */}
      <div className="voice-container">
        {/* Controls */}
        <div className="controls">
          <button className="control-btn" onClick={() => setShowSummary(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <span>Ver resumen</span>
          </button>
          <button className="control-btn icon-only" onClick={togglePause}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isPaused ? (
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              ) : (
                <>
                  <rect x="6" y="4" width="4" height="16"></rect>
                  <rect x="14" y="4" width="4" height="16"></rect>
                </>
              )}
            </svg>
            <span>{isPaused ? 'Reanudar' : 'Pausar'}</span>
          </button>
          <button className="control-btn icon-only close-btn" onClick={closeVoice}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Status Text */}
        <div className={`status-text ${status ? (isPaused ? 'paused' : 'active') : ''}`}>
          {status}
        </div>

        {/* Orb Animation */}
        <div className="orb-container">
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
          <div className="ring ring-3"></div>
          <div 
            className={`orb ${isListening ? 'listening' : ''} ${status === 'Procesando...' ? 'processing' : ''} ${status === 'Gandia está hablando...' ? 'speaking' : ''}`}
            ref={orbRef}
            onClick={toggleListening}
          >
            <svg className="mic-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
              <line x1="12" y1="19" x2="12" y2="23"></line>
              <line x1="8" y1="23" x2="16" y2="23"></line>
            </svg>
          </div>
        </div>
      </div>

      {/* Right Panel - Response */}
      <div className="right-panel">
        <div className="response">
          <div className="response-label">Respuesta de Gandia</div>
          <div className={`response-text ${isResponseEmpty ? 'empty' : ''}`}>
            {response}
          </div>
        </div>
      </div>

      {/* Summary Modal */}
      {showSummary && (
        <div className="modal-overlay active">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Resumen de la conversación</h3>
              <button className="modal-close" onClick={() => setShowSummary(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="summary-item">
                <div className="summary-label">Tu solicitud</div>
                <div className="summary-text">Necesito registrar un nuevo pasaporte para un becerro que acaba de nacer</div>
              </div>
              <div className="summary-item">
                <div className="summary-label">Respuesta de Gandia</div>
                <div className="summary-text">Perfecto. Vamos a registrar el pasaporte del becerro. ¿Cuál es el ID oficial del animal o el número de arete?</div>
              </div>
              <div className="summary-item">
                <div className="summary-label">Estado actual</div>
                <div className="summary-text">Esperando información del ID oficial del animal para continuar con el registro del pasaporte</div>
              </div>
              <div className="summary-item">
                <div className="summary-label">Próximos pasos</div>
                <div className="summary-text">
                  • Proporcionar ID oficial del becerro<br />
                  • Completar datos del pasaporte<br />
                  • Adjuntar documentación requerida
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn" onClick={copySummary}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                Copiar
              </button>
              <button className="modal-btn primary" onClick={sendToChat}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                Enviar al chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}