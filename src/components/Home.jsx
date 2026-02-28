import React from 'react';

export default function Home({ onSelectMode }) {
    return (
        <div style={styles.container} className="animate-pop-fast">
            <div style={styles.header}>
                {/* 젤리 블롭 캐릭터 느낌의 단순형 타이틀 로고 장식 */}
                <div style={styles.logoBlob} className="animate-bounce-jelly">
                    <div style={styles.eyeLeft}></div>
                    <div style={styles.eyeRight}></div>
                    <div style={styles.mouth}></div>
                </div>
                <h1 style={styles.title}>구구수학</h1>
                <p style={styles.subtitle}>귀여운 캐릭터들과 덧셈, 곱셈 놀이</p>
            </div>

            <div style={styles.menuContainer}>

                {/* Addition Mode */}
                <button
                    className="btn-flat"
                    style={{ ...styles.menuButton, backgroundColor: 'var(--color-pastel-pink)' }}
                    onClick={() => onSelectMode('addition')}
                >
                    <div style={styles.blobIcon}>
                        <div style={{ ...styles.blobEye, left: '25%' }}></div>
                        <div style={{ ...styles.blobEye, right: '25%' }}></div>
                    </div>
                    <div style={styles.buttonText}>
                        <span style={styles.buttonTitle}>덧셈 팡팡</span>
                        <span style={styles.buttonDesc}>기초 수 개념 익히기</span>
                    </div>
                </button>

                {/* Multiplication Mode */}
                <button
                    className="btn-flat"
                    style={{ ...styles.menuButton, backgroundColor: 'var(--color-pastel-purple)' }}
                    onClick={() => onSelectMode('multiplication')}
                >
                    <div style={styles.blobIcon}>
                        <span style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>×</span>
                    </div>
                    <div style={styles.buttonText}>
                        <span style={styles.buttonTitle}>구구단 톡톡</span>
                        <span style={styles.buttonDesc}>바구니에 사과 담기</span>
                    </div>
                </button>

                {/* Bingo Mode */}
                <button
                    className="btn-flat"
                    style={{ ...styles.menuButton, backgroundColor: 'var(--color-pastel-green)' }}
                    onClick={() => onSelectMode('bingo')}
                >
                    <div style={styles.blobIcon}>
                        <span style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>★</span>
                    </div>
                    <div style={styles.buttonText}>
                        <span style={styles.buttonTitle}>빙고 챌린지</span>
                        <span style={styles.buttonDesc}>3x3 타일 맞추기</span>
                    </div>
                </button>

                {/* Canvas Mode */}
                <button
                    className="btn-flat"
                    style={{ ...styles.menuButton, backgroundColor: 'var(--color-pastel-orange)' }}
                    onClick={() => onSelectMode('canvas')}
                >
                    <div style={styles.blobIcon}>
                        <div style={{ ...styles.blobEye, left: '25%', top: '35%' }}></div>
                        <div style={{ ...styles.blobEye, right: '25%', top: '35%' }}></div>
                        <div style={{ width: '10px', height: '4px', backgroundColor: '#fff', position: 'absolute', bottom: '12px', borderRadius: '10px' }}></div>
                    </div>
                    <div style={styles.buttonText}>
                        <span style={styles.buttonTitle}>나의 캔버스</span>
                        <span style={styles.buttonDesc}>귀여운 프렌즈 모으기</span>
                    </div>
                </button>

            </div>
        </div>
    );
}

const styles = {
    container: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '2rem',
        background: 'transparent',
        height: '100%',
        maxWidth: '480px',
        margin: '0 auto',
        width: '100%'
    },
    header: {
        textAlign: 'center',
        marginBottom: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    logoBlob: {
        width: '80px',
        height: '70px',
        backgroundColor: 'var(--color-point-magenta)',
        borderRadius: '50% 40% 60% 45%', // Blob shape
        marginBottom: '1rem',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        border: '3px solid var(--border-color)',
        boxShadow: 'var(--shadow-flat)'
    },
    eyeLeft: {
        width: '10px', height: '10px', backgroundColor: '#fff', borderRadius: '50%', position: 'absolute', left: '20px', top: '25px', border: '2px solid #333'
    },
    eyeRight: {
        width: '10px', height: '10px', backgroundColor: '#fff', borderRadius: '50%', position: 'absolute', right: '20px', top: '25px', border: '2px solid #333'
    },
    mouth: {
        width: '16px', height: '8px', backgroundColor: '#333', borderRadius: '0 0 16px 16px', position: 'absolute', bottom: '15px'
    },
    title: {
        fontSize: '2.5rem',
        color: 'var(--text-main)',
        marginBottom: '0.2rem',
        fontWeight: '900',
        letterSpacing: '-1.5px',
        textShadow: '2px 2px 0px #fff'
    },
    subtitle: {
        color: 'var(--text-muted)',
        fontSize: '1rem',
        fontWeight: '800',
        letterSpacing: '-0.5px',
        backgroundColor: '#fff',
        padding: '0.2rem 0.8rem',
        borderRadius: '12px',
        border: '2px solid #333'
    },
    menuContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
    },
    menuButton: {
        display: 'flex',
        alignItems: 'center',
        padding: '1rem 1.5rem',
        gap: '1.2rem',
        position: 'relative',
        borderRadius: 'var(--border-radius-md)', /* 24px */
        textAlign: 'left'
    },
    blobIcon: {
        width: '50px',
        height: '50px',
        backgroundColor: 'rgba(255,255,255,0.4)',
        borderRadius: '50% 40% 60% 45%',
        border: '2px solid var(--border-color)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
    },
    blobEye: {
        width: '8px', height: '8px', backgroundColor: 'var(--text-main)', borderRadius: '50%', position: 'absolute', top: '40%'
    },
    buttonText: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        flex: 1
    },
    buttonTitle: {
        fontSize: '1.5rem',
        fontWeight: '900',
        marginBottom: '0.1rem',
        color: 'var(--text-main)',
        letterSpacing: '-1px'
    },
    buttonDesc: {
        fontSize: '0.9rem',
        color: 'var(--text-main)',
        fontWeight: '700',
        opacity: 0.8
    }
};
