import React from 'react';
import { fit } from '../utils/fit';

export default function Home({ onSelectMode }) {
    return (
        <div style={styles.container} className="animate-pop-fast">
            <div style={styles.header}>
                {/* 3D Clay 로고 이미지 적용 */}
                <img
                    src="logo-character.png"
                    alt="구구수학 캐릭터"
                    style={{ height: fit('30px', 8, '80px'), width: 'auto', marginBottom: fit('2px', 1, '10px'), filter: 'drop-shadow(3px 3px 0px rgba(0,0,0,0.15))', transformOrigin: 'bottom center' }}
                    className="animate-bounce-jelly"
                />
                <img
                    src="logo-text.png"
                    alt="구구수학 3D 텍스트 로고"
                    style={styles.mainLogo}
                />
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
                        <span style={styles.buttonDesc}>간식·물건 세며 곱셈하기</span>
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
        justifyContent: 'flex-start',
        padding: `${fit('0.6rem', 2.5, '2rem')} 1.25rem`,
        background: 'transparent',
        minHeight: 0,
        maxWidth: '480px',
        margin: '0 auto',
        width: '100%'
    },
    header: {
        marginTop: 'auto',
        textAlign: 'center',
        marginBottom: fit('0.6rem', 2.5, '2rem'),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    mainLogo: {
        height: fit('36px', 10, '95px'),
        width: 'auto',
        maxWidth: '80%',
        objectFit: 'contain',
        marginBottom: fit('0.3rem', 1.5, '1rem'),
        filter: 'drop-shadow(3px 3px 0px rgba(0,0,0,0.1))'
    },
    subtitle: {
        color: 'var(--text-muted)',
        fontSize: fit('0.85rem', 2, '1rem'),
        fontWeight: '800',
        letterSpacing: '-0.5px',
        backgroundColor: '#fff',
        padding: '0.2rem 0.8rem',
        borderRadius: '12px',
        border: '2px solid #333'
    },
    menuContainer: {
        marginBottom: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: fit('0.45rem', 1.4, '1rem')
    },
    menuButton: {
        display: 'flex',
        alignItems: 'center',
        padding: `${fit('0.35rem', 1.3, '1rem')} 1.25rem`,
        gap: '1.2rem',
        position: 'relative',
        borderRadius: 'var(--border-radius-md)', /* 24px */
        textAlign: 'left'
    },
    blobIcon: {
        width: fit('36px', 6, '50px'),
        height: fit('36px', 6, '50px'),
        flexShrink: 0,
        backgroundColor: 'rgba(255,255,255,0.45)',
        borderRadius: '50% 40% 60% 45%',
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
        fontSize: fit('1.1rem', 3, '1.5rem'),
        lineHeight: 1.35,
        fontWeight: '900',
        marginBottom: '0.1rem',
        color: 'var(--text-main)',
        letterSpacing: '-1px'
    },
    buttonDesc: {
        fontSize: fit('0.8rem', 1.8, '0.9rem'),
        lineHeight: 1.35,
        color: 'var(--text-main)',
        fontWeight: '700',
        opacity: 0.8
    }
};
