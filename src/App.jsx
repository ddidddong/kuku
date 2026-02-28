import { useState, useEffect } from 'react';
import Home from './components/Home';
import AdditionMode from './components/AdditionMode';
import MultiplicationMode from './components/MultiplicationMode';
import BingoMode from './components/BingoMode';
import CanvasMode from './components/CanvasMode';
import { soundManager } from './utils/soundManager';

function App() {
  // 'home', 'addition', 'multiplication', 'bingo', 'canvas'
  const [currentMode, setCurrentMode] = useState('home');
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(soundManager.isMuted);
  const [showSplash, setShowSplash] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (showSplash) {
      const fadeTimer = setTimeout(() => setIsFading(true), 1500); // Wait 1.5s
      const hideTimer = setTimeout(() => setShowSplash(false), 2000); // Fade out 0.5s then hide
      return () => { clearTimeout(fadeTimer); clearTimeout(hideTimer); };
    }
  }, [showSplash]);

  const toggleSound = () => {
    soundManager.init(); // Initialize audio context on first user interaction
    const newMuted = !isMuted;
    soundManager.setMuted(newMuted);
    setIsMuted(newMuted);
  };

  // Mock progress simulation for demonstration
  useEffect(() => {
    if (currentMode !== 'home') {
      setProgress(50); // specific modes show 50%
    } else {
      setProgress(0);
    }
  }, [currentMode]);

  const renderView = () => {
    switch (currentMode) {
      case 'addition':
        return <AdditionMode onBack={() => setCurrentMode('home')} />;
      case 'multiplication':
        return <MultiplicationMode onBack={() => setCurrentMode('home')} />;
      case 'bingo':
        return <BingoMode onBack={() => setCurrentMode('home')} />;
      case 'canvas':
        return <CanvasMode onBack={() => setCurrentMode('home')} />;
      case 'home':
      default:
        return <Home onSelectMode={setCurrentMode} />;
    }
  };

  const getPageTitle = () => {
    switch (currentMode) {
      case 'addition': return '덧셈 팡팡';
      case 'multiplication': return '구구단 톡톡';
      case 'bingo': return '빙고 챌린지';
      case 'canvas': return '나의 캔버스';
      case 'home':
      default: return '구구수학';
    }
  };

  return (
    <>
      {showSplash && (
        <div className={`splash-screen ${isFading ? 'fade-out' : ''}`}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem' }}>
            <img src="/logo-character.png" alt="구구수학 캐릭터" style={{ width: '120px', filter: 'drop-shadow(4px 4px 0px rgba(0,0,0,0.15))' }} className="animate-bounce-jelly" />
            <img src="/logo-text.png" alt="구구수학 스플래시 텍스트" className="splash-logo" />
          </div>
        </div>
      )}

      <div className="app-container">
        {/* Progress Bar (Thin 1px Line) */}
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Sticky GNB */}
        <div className="sticky-gnb">
          <div className="title font-number">{getPageTitle()}</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              className="btn-flat"
              style={{ width: '36px', height: '36px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.2rem', paddingBottom: '2px', backgroundColor: '#fff', borderColor: 'var(--text-main)', borderRadius: '12px' }}
              onClick={toggleSound}
              title={isMuted ? "소리 켜기" : "소리 끄기"}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
            {currentMode !== 'home' && (
              <button
                className="btn-flat"
                style={{ width: '36px', height: '36px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.2rem', paddingBottom: '2px', backgroundColor: 'var(--color-pastel-pink)', borderColor: 'var(--text-main)', borderRadius: '12px' }}
                onClick={() => setCurrentMode('home')}
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div style={{ flex: 1, paddingTop: '60px', display: 'flex', flexDirection: 'column', backgroundColor: 'transparent' }}>
          {renderView()}
        </div>
      </div>
    </>
  );
}

export default App;
