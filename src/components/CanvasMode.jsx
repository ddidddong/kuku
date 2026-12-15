import React, { useState, useEffect } from 'react';
import { fit } from '../utils/fit';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/soundManager';

export default function CanvasMode({ onBack }) {
    // Load saved collection or start empty
    const [collection, setCollection] = useState(() => {
        const saved = localStorage.getItem('kuku_collection');
        return saved ? JSON.parse(saved) : [];
    });

    const [isDrawing, setIsDrawing] = useState(false);
    const [drawnJelly, setDrawnJelly] = useState(null);

    // Save to local storage whenever collection changes
    useEffect(() => {
        localStorage.setItem('kuku_collection', JSON.stringify(collection));
    }, [collection]);

    const handleDraw = () => {
        if (collection.length >= 5 || isDrawing) return;

        soundManager.playTone(400, 'sine', 0.1, 0.5); // Button click
        setIsDrawing(true);

        // Find available jellies
        const available = [1, 2, 3, 4, 5].filter(num => !collection.includes(num));
        const randomPick = available[Math.floor(Math.random() * available.length)];

        // Simulate machine working
        setTimeout(() => {
            soundManager.playCorrect(); // Tada!
            setDrawnJelly(randomPick);

            // Wait reading the jelly, then add to collection
            setTimeout(() => {
                setCollection(prev => [...prev, randomPick]);
                setDrawnJelly(null);
                setIsDrawing(false);

                if (collection.length === 4) { // This was the last one
                    setTimeout(() => soundManager.playBingo(), 500);
                }
            }, 2500);
        }, 1500);
    };

    const handleReset = () => {
        if (window.confirm("정말 수집한 젤리들을 모두 놔줄까요?")) {
            soundManager.playTone(200, 'sawtooth', 0.2, 0.5);
            setCollection([]);
            setDrawnJelly(null);
            setIsDrawing(false);
        }
    };

    const renderBlobSVG = (type) => {
        switch (type) {
            case 1:
                return (
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                        <g transform="translate(10, -5)">
                            <path d="M40 0 C70 0 80 30 80 60 C80 90 60 100 40 100 C10 100 0 80 0 50 C0 20 10 0 40 0 Z" fill="var(--color-pastel-pink)" />
                            <ellipse cx="20" cy="22" rx="7" ry="4" fill="#fff" opacity="0.45" transform="rotate(-30 20 22)" />
                            <circle cx="17" cy="52" r="5" fill="#FF8FB8" opacity="0.6" />
                            <circle cx="63" cy="52" r="5" fill="#FF8FB8" opacity="0.6" />
                            <circle cx="25" cy="40" r="4" fill="#333" />
                            <circle cx="55" cy="40" r="4" fill="#333" />
                            <path d="M35 55 Q 40 65 45 55" stroke="#333" strokeWidth="3" strokeLinecap="round" fill="none" />
                        </g>
                    </svg>
                );
            case 2:
                return (
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                        <g transform="translate(15, 10)">
                            <path d="M30 0 C60 -10 70 20 60 50 C50 80 30 90 10 70 C-10 50 -10 10 30 0 Z" fill="var(--color-pastel-purple)" />
                            <ellipse cx="18" cy="12" rx="6" ry="3.5" fill="#fff" opacity="0.45" transform="rotate(-30 18 12)" />
                            <circle cx="20" cy="30" r="6" fill="#fff" />
                            <circle cx="45" cy="25" r="6" fill="#fff" />
                            <circle cx="20" cy="30" r="2" fill="#333" />
                            <circle cx="45" cy="25" r="2" fill="#333" />
                            <circle cx="32" cy="45" r="6" fill="#333" />
                        </g>
                    </svg>
                );
            case 3:
                return (
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                        <g transform="translate(5, 5)">
                            <path d="M50 0 C80 0 90 20 90 50 C90 80 70 100 40 90 C10 80 0 40 20 10 C30 -5 20 0 50 0 Z" fill="var(--color-pastel-green)" />
                            <ellipse cx="30" cy="20" rx="7" ry="4" fill="#fff" opacity="0.45" transform="rotate(-30 30 20)" />
                            <circle cx="33" cy="47" r="4.5" fill="#FF9AA8" opacity="0.55" />
                            <circle cx="73" cy="47" r="4.5" fill="#FF9AA8" opacity="0.55" />
                            <line x1="35" y1="35" x2="45" y2="35" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                            <line x1="60" y1="35" x2="70" y2="35" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                            <path d="M45 50 Q 52 60 60 50" stroke="#333" strokeWidth="3" strokeLinecap="round" fill="none" />
                        </g>
                    </svg>
                );
            case 4:
                return (
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                        <g transform="translate(10, 10)">
                            <path d="M35 10 C60 0 80 20 70 45 C60 70 30 70 10 50 C-10 30 10 20 35 10 Z" fill="var(--color-pastel-orange)" />
                            <ellipse cx="25" cy="20" rx="6" ry="3.5" fill="#fff" opacity="0.45" transform="rotate(-25 25 20)" />
                            <circle cx="30" cy="35" r="3" fill="#333" />
                            <circle cx="50" cy="35" r="3" fill="#333" />
                            <circle cx="40" cy="45" r="4" fill="#F4849B" />
                        </g>
                    </svg>
                );
            case 5:
                return (
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                        <g transform="translate(20, 15)">
                            <path d="M30 0 C60 0 60 20 60 40 C60 60 40 70 20 60 C0 50 0 20 30 0 Z" fill="var(--color-point-yellow)" />
                            <ellipse cx="22" cy="10" rx="6" ry="3.5" fill="#fff" opacity="0.5" transform="rotate(-30 22 10)" />
                            <circle cx="15" cy="30" r="4" fill="#FFB0A0" opacity="0.6" />
                            <circle cx="55" cy="30" r="4" fill="#FFB0A0" opacity="0.6" />
                            <path d="M20 20 Q 25 15 30 20" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none" />
                            <path d="M40 20 Q 45 15 50 20" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none" />
                            <path d="M30 35 Q 35 40 40 35" stroke="#333" strokeWidth="2" strokeLinecap="round" fill="none" />
                        </g>
                    </svg>
                );
            default: return null;
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h3 style={styles.title}>내 젤리 도감</h3>
                <p style={styles.subtitle}>숨어있는 친구들을 수집해요!</p>
            </div>

            {/* Collection Grid */}
            <div style={styles.collectionPanel}>
                <div style={styles.grid}>
                    {[1, 2, 3, 4, 5].map((id) => (
                        <div key={id} style={styles.slot}>
                            {collection.includes(id) ? (
                                <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                                    style={{ width: '100%', height: '100%', zIndex: 2 }}
                                    className="animate-bounce-jelly"
                                >
                                    {renderBlobSVG(id)}
                                </motion.div>
                            ) : (
                                <span style={styles.questionMark}>?</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Gacha Stage */}
            <div style={styles.gachaStage}>
                <AnimatePresence>
                    {isDrawing && !drawnJelly && (
                        <motion.div
                            key="machine"
                            initial={{ scale: 0.8 }}
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, -15, 15, -15, 15, 0],
                            }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            style={styles.mysteryBox}
                        >
                            <span style={{ fontSize: '5rem', filter: 'drop-shadow(3px 3px 0px rgba(0,0,0,0.15))' }}>🎁</span>
                        </motion.div>
                    )}

                    {drawnJelly && (
                        <motion.div
                            key="prize"
                            initial={{ scale: 0, y: 50, opacity: 0 }}
                            animate={{ scale: 1.6, y: -20, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0, y: -100 }}
                            transition={{ type: 'spring', bounce: 0.5 }}
                            style={styles.prizeContainer}
                        >
                            <div style={styles.prizeGlow} />
                            <div style={{ position: 'relative', zIndex: 2, width: '100px', height: '100px' }}>
                                {renderBlobSVG(drawnJelly)}
                            </div>
                        </motion.div>
                    )}

                    {!isDrawing && collection.length < 5 && (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={styles.idleState}
                        >
                            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '10px' }}>🕹️</span>
                            <span style={{ fontWeight: '800', color: 'var(--text-main)', backgroundColor: '#fff', padding: '0.4rem 1.2rem', borderRadius: '20px', border: '2px solid var(--border-color)', boxShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>어떤 친구가 나올까?</span>
                        </motion.div>
                    )}

                    {!isDrawing && collection.length >= 5 && (
                        <motion.div
                            key="complete"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            style={styles.idleState}
                            className="animate-bounce-jelly"
                        >
                            <span style={{ fontSize: '4rem', display: 'block' }}>🏆</span>
                            <h2 style={{ color: 'var(--color-point-magenta)', WebkitTextStroke: '1px var(--border-color)', textShadow: '2px 2px 0px #fff' }}>도감 완성!</h2>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Action Area */}
            <div style={styles.actionArea}>
                <button
                    className="btn-flat"
                    style={{
                        ...styles.drawBtn,
                        backgroundColor: (isDrawing || collection.length >= 5) ? '#eee' : 'var(--color-point-magenta)',
                        color: (isDrawing || collection.length >= 5) ? '#999' : '#fff',
                        transform: (isDrawing || collection.length >= 5) ? 'translate(4px, 4px)' : 'none',
                        boxShadow: (isDrawing || collection.length >= 5) ? 'none' : 'var(--shadow-flat)'
                    }}
                    onClick={handleDraw}
                    disabled={isDrawing || collection.length >= 5}
                >
                    <span className="font-number">
                        {collection.length >= 5 ? '가득 찼어요!' : isDrawing ? '뽑는 중...' : '오늘의 젤리 뽑기!'}
                    </span>
                </button>

                {collection.length > 0 && !isDrawing && (
                    <button
                        className="btn-flat"
                        style={styles.resetBtn}
                        onClick={handleReset}
                    >
                        컬렉션 초기화
                    </button>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
    },
    header: {
        padding: `${fit('0.5rem', 2.5, '1.5rem')} 1rem ${fit('0.2rem', 1, '1rem')}`,
        flexShrink: 0,
        textAlign: 'center',
    },
    title: {
        fontSize: fit('1.7rem', 4.5, '2.5rem'),
        lineHeight: 1.3,
        fontWeight: '900',
        color: 'var(--text-main)',
        marginBottom: fit('0.1rem', 0.6, '0.5rem'),
        WebkitTextStroke: '1px var(--border-color)',
        textShadow: '3px 3px 0px #fff'
    },
    subtitle: {
        fontSize: fit('0.9rem', 2.2, '1.1rem'),
        color: 'var(--text-main)',
        fontWeight: '700',
    },
    collectionPanel: {
        padding: `${fit('0.3rem', 1.2, '1rem')} 1rem`,
        flexShrink: 0,
        display: 'flex',
        justifyContent: 'center',
    },
    grid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: fit('0.5rem', 1.4, '0.8rem'),
        justifyContent: 'center',
        padding: fit('0.7rem', 2.4, '1.5rem'),
        backgroundColor: '#fff',
        borderRadius: '30px',
        border: '3px solid var(--border-color)',
        boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.05), var(--shadow-flat)',
        maxWidth: '350px'
    },
    slot: {
        width: fit('44px', 7, '60px'),
        height: fit('44px', 7, '60px'),
        borderRadius: '50%',
        backgroundColor: 'var(--bg-app)',
        border: '2px dashed #ccc',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.05)',
        position: 'relative',
        padding: fit('6px', 1.2, '10px')
    },
    questionMark: {
        fontSize: '1.5rem',
        color: '#ccc',
        fontFamily: 'Jua, sans-serif'
    },
    gachaStage: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        minHeight: fit('110px', 18, '200px')
    },
    mysteryBox: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute'
    },
    prizeContainer: {
        position: 'absolute',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    prizeGlow: {
        position: 'absolute',
        width: '150px',
        height: '150px',
        backgroundColor: 'var(--color-point-yellow)',
        borderRadius: '50%',
        filter: 'blur(20px)',
        opacity: 0.6,
        zIndex: 1
    },
    idleState: {
        textAlign: 'center',
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    actionArea: {
        padding: `${fit('0.8rem', 3, '2rem')} 1.5rem`,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: fit('0.5rem', 1.6, '1rem'),
        backgroundColor: 'var(--bg-outer)',
        borderTop: 'var(--border-width) solid var(--border-color)',
        borderTopLeftRadius: '30px',
        borderTopRightRadius: '30px',
        boxShadow: '0 -4px 10px rgba(0,0,0,0.02)'
    },
    drawBtn: {
        width: '100%',
        maxWidth: '300px',
        padding: fit('0.6rem', 2, '1.2rem'),
        fontSize: fit('1.35rem', 3.6, '1.8rem'),
        WebkitTextStroke: '1px var(--border-color)'
    },
    resetBtn: {
        padding: `${fit('0.35rem', 1.1, '0.6rem')} 1.2rem`,
        fontSize: fit('0.85rem', 2, '1rem'),
        backgroundColor: '#fff',
        color: 'var(--text-muted)',
        border: '2px solid #ddd',
        boxShadow: 'none',
        transform: 'none'
    }
};
