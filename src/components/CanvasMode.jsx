import React, { useState } from 'react';

export default function CanvasMode({ onBack }) {
    // 0: Empty, 1: Pink Blob, 2: Purple Blob, 3: Green Blob, 4: Orange Blob, 5: Yellow Blob
    const [progress, setProgress] = useState(0);

    const handleDraw = () => {
        if (progress < 5) {
            setProgress(prev => prev + 1);
        }
    };

    const handleReset = () => {
        setProgress(0);
    };

    // Blob SVG Library matching our brand colors
    const renderBlob = (type) => {
        switch (type) {
            case 1: // Pink Blob (Center Bottom)
                return (
                    <g className="animate-bounce-jelly" transform="translate(180, 180)">
                        <path d="M40 0 C70 0 80 30 80 60 C80 90 60 100 40 100 C10 100 0 80 0 50 C0 20 10 0 40 0 Z" fill="var(--color-pastel-pink)" stroke="var(--border-color)" strokeWidth="3" />
                        <circle cx="25" cy="40" r="4" fill="#333" />
                        <circle cx="55" cy="40" r="4" fill="#333" />
                        <path d="M35 55 Q 40 65 45 55" stroke="#333" strokeWidth="3" strokeLinecap="round" fill="none" />
                    </g>
                );
            case 2: // Purple Blob (Left)
                return (
                    <g className="animate-bounce-jelly" transform="translate(60, 140)" style={{ animationDelay: '0.2s' }}>
                        <path d="M30 0 C60 -10 70 20 60 50 C50 80 30 90 10 70 C-10 50 -10 10 30 0 Z" fill="var(--color-pastel-purple)" stroke="var(--border-color)" strokeWidth="3" />
                        <circle cx="20" cy="30" r="5" fill="#fff" stroke="#333" strokeWidth="2" />
                        <circle cx="45" cy="25" r="5" fill="#fff" stroke="#333" strokeWidth="2" />
                        <circle cx="20" cy="30" r="2" fill="#333" />
                        <circle cx="45" cy="25" r="2" fill="#333" />
                        <circle cx="32" cy="45" r="6" fill="#333" />
                    </g>
                );
            case 3: // Green Blob (Right Top)
                return (
                    <g className="animate-bounce-jelly" transform="translate(260, 80)" style={{ animationDelay: '0.4s' }}>
                        <path d="M50 0 C80 0 90 20 90 50 C90 80 70 100 40 90 C10 80 0 40 20 10 C30 -5 20 0 50 0 Z" fill="var(--color-pastel-green)" stroke="var(--border-color)" strokeWidth="3" />
                        <line x1="35" y1="35" x2="45" y2="35" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                        <line x1="60" y1="35" x2="70" y2="35" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                        <path d="M45 50 Q 52 60 60 50" stroke="#333" strokeWidth="3" strokeLinecap="round" fill="none" />
                    </g>
                );
            case 4: // Orange Blob (Left Bottom)
                return (
                    <g className="animate-bounce-jelly" transform="translate(40, 220)" style={{ animationDelay: '0.6s' }}>
                        <path d="M35 10 C60 0 80 20 70 45 C60 70 30 70 10 50 C-10 30 10 20 35 10 Z" fill="var(--color-pastel-orange)" stroke="var(--border-color)" strokeWidth="3" />
                        <circle cx="30" cy="35" r="3" fill="#333" />
                        <circle cx="50" cy="35" r="3" fill="#333" />
                        <circle cx="40" cy="45" r="4" fill="#F4849B" />
                    </g>
                );
            case 5: // Yellow Blob (Right Bottom)
                return (
                    <g className="animate-bounce-jelly" transform="translate(280, 200)" style={{ animationDelay: '0.8s' }}>
                        <path d="M30 0 C60 0 60 20 60 40 C60 60 40 70 20 60 C0 50 0 20 30 0 Z" fill="var(--color-point-yellow)" stroke="var(--border-color)" strokeWidth="3" />
                        <path d="M20 20 Q 25 15 30 20" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none" />
                        <path d="M40 20 Q 45 15 50 20" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none" />
                        <path d="M30 35 Q 35 40 40 35" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </g>
                );
            default: return null;
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h3 style={styles.title}>나의 캔버스</h3>
                <p style={styles.subtitle}>오늘의 젤리 몬스터 친구들을 수집해요!</p>
            </div>

            <div style={styles.canvasArea}>
                <div className="flat-card" style={styles.canvasFrame}>
                    <svg viewBox="0 0 400 300" style={styles.svg}>
                        {progress >= 1 && renderBlob(1)}
                        {progress >= 2 && renderBlob(2)}
                        {progress >= 3 && renderBlob(3)}
                        {progress >= 4 && renderBlob(4)}
                        {progress >= 5 && renderBlob(5)}
                    </svg>
                </div>
            </div>

            <div style={styles.actionArea}>
                <p style={styles.statusText}>
                    {progress < 5 ? `모아본 친구들: ${progress}/5` : '🎉 5마리 모두 찾았어요! 내일 또 만나요!'}
                </p>
                <div style={styles.btnRow}>
                    <button
                        className="btn-flat animate-pop-fast"
                        style={styles.drawBtn}
                        onClick={handleDraw}
                        disabled={progress >= 5}
                    >
                        친구 부르기
                    </button>
                    <button
                        className="btn-flat"
                        style={styles.resetBtn}
                        onClick={handleReset}
                    >
                        초기화
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
    },
    header: {
        padding: '2rem',
        textAlign: 'center',
    },
    title: {
        fontSize: '2.5rem',
        fontWeight: '900',
        color: 'var(--text-main)',
        marginBottom: '0.2rem',
        WebkitTextStroke: '1px var(--border-color)',
        textShadow: '2px 2px 0px #fff'
    },
    subtitle: {
        fontSize: '1.1rem',
        color: 'var(--text-main)',
        fontWeight: '700',
        backgroundColor: '#fff',
        padding: '0.2rem 1rem',
        border: '2px solid var(--border-color)',
        borderRadius: '16px',
        display: 'inline-block'
    },
    canvasArea: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem 2rem'
    },
    canvasFrame: {
        width: '100%',
        maxWidth: '400px',
        aspectRatio: '4/3',
        backgroundColor: 'var(--bg-app)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        boxShadow: 'inset 0 0 20px rgba(0,0,0,0.05), var(--shadow-flat)'
    },
    svg: {
        width: '100%',
        height: '100%'
    },
    actionArea: {
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        backgroundColor: 'rgba(255, 255, 255, 0.6)',
        borderTop: 'var(--border-width) solid var(--border-color)'
    },
    statusText: {
        fontSize: '1.4rem',
        fontWeight: '900',
        color: 'var(--text-main)'
    },
    btnRow: {
        display: 'flex',
        gap: '1rem'
    },
    drawBtn: {
        padding: '1rem 2rem',
        fontSize: '1.3rem',
        backgroundColor: 'var(--color-point-magenta)',
        color: '#fff',
        WebkitTextStroke: '1px var(--border-color)'
    },
    resetBtn: {
        padding: '1rem 2rem',
        fontSize: '1.3rem',
        backgroundColor: '#fff',
        color: 'var(--text-muted)'
    }
};
