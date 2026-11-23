import React, { useState, useEffect } from 'react';
import { soundManager } from '../utils/soundManager';

export default function MultiplicationMode({ onBack }) {
    const [level, setLevel] = useState(2); // table 2~9
    const [num1, setNum1] = useState(2);
    const [num2, setNum2] = useState(1);
    const [answer, setAnswer] = useState('');
    const [isCorrect, setIsCorrect] = useState(null);
    const [options, setOptions] = useState([]);
    const [showOk, setShowOk] = useState(false);

    const generateQuestion = (forcedLevel) => {
        const activeLevel = forcedLevel || level;
        const n1 = activeLevel;
        const n2 = Math.floor(Math.random() * 9) + 1;
        setNum1(n1);
        setNum2(n2);
        setAnswer('');
        setIsCorrect(null);
        setShowOk(false);

        // Generate choices
        const correctAns = n1 * n2;
        const opts = new Set([correctAns]);
        while (opts.size < 4) {
            let offset = Math.floor(Math.random() * 5) + 1;
            opts.add(Math.random() > 0.5 ? correctAns + offset : Math.abs(correctAns - offset));
        }
        setOptions(Array.from(opts).sort(() => Math.random() - 0.5));
    };

    useEffect(() => {
        generateQuestion(level);
    }, [level]);

    const handleSelectOption = (num) => {
        if (isCorrect) return; // already solved
        setAnswer(num);
        if (num === num1 * num2) {
            soundManager.playCorrect();
            setIsCorrect(true);
            setShowOk(true); // Trigger fast OK popup
            setTimeout(() => {
                generateQuestion();
            }, 800); // 0.8s fast tempo
        } else {
            soundManager.playWrong();
            setIsCorrect(false);
            setTimeout(() => setAnswer(''), 500);
        }
    };

    // Render flat-illustration baskets, each holding num1 apples
    const renderVisuals = () => {
        const displayGroups = Math.min(num2, 9);
        const applesPerBasket = Math.min(num1, 9);

        return (
            <div style={styles.visualContainer}>
                {Array.from({ length: displayGroups }).map((_, i) => (
                    <div key={i} style={styles.basket} className="animate-pop-fast">
                        <AppleBasket count={applesPerBasket} />
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div style={styles.container}>
            {/* Action Feedback OK Popup! */}
            {showOk && (
                <div style={styles.okPopup} className="animate-pop-fast">
                    <div style={styles.okBlob}>
                        <span style={styles.okText}>OK!</span>
                    </div>
                </div>
            )}

            {/* Table Selector */}
            <div style={styles.tableSelector}>
                {[2, 3, 4, 5, 6, 7, 8, 9].map((tbl) => (
                    <button
                        key={tbl}
                        className={`btn-flat ${level === tbl ? 'active' : ''}`}
                        style={level === tbl ? styles.tableBtnActive : styles.tableBtn}
                        onClick={() => setLevel(tbl)}
                    >
                        {tbl}단
                    </button>
                ))}
            </div>

            {/* Play Area */}
            <div style={styles.playArea}>

                {/* Visual Representation Area */}
                <div style={styles.illustrationArea}>
                    {renderVisuals()}
                </div>

                <div style={styles.equationRow}>
                    <div style={styles.numberBox}>
                        <span className="font-number" style={{ ...styles.numberText, color: 'var(--color-point-magenta)' }}>{num1}</span>
                    </div>

                    <span style={styles.operator}>×</span>

                    <div style={styles.numberBox}>
                        <span className="font-number" style={{ ...styles.numberText, color: 'var(--color-pastel-purple)' }}>{num2}</span>
                    </div>

                    <span style={styles.operator}>=</span>

                    <div style={{ ...styles.slot, ...(isCorrect === false ? styles.slotWrong : {}) }} className="slot-flat">
                        {answer !== '' && (
                            <div className="btn-flat animate-pop-fast" style={{ ...styles.optionChip, width: '100%', height: '100%', backgroundColor: isCorrect ? 'var(--color-point-mint)' : isCorrect === false ? 'var(--color-point-coral)' : 'var(--color-pastel-green)' }}>
                                <span className="font-number">{answer}</span>
                            </div>
                        )}
                        {answer === '' && <span className="font-number" style={styles.questionMark}>?</span>}
                    </div>
                </div>
            </div>

            {/* Card UI (Bottom Options) */}
            <div style={styles.optionsArea}>
                {options.map((opt, i) => (
                    <button
                        key={i}
                        className="btn-flat"
                        style={{ ...styles.optionChip, backgroundColor: 'var(--color-pastel-green)' }}
                        onClick={() => handleSelectOption(opt)}
                    >
                        <span className="font-number">{opt}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

const styles = {
    container: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
    },
    okPopup: {
        position: 'absolute',
        top: '40%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 100,
        pointerEvents: 'none'
    },
    okBlob: {
        backgroundColor: 'var(--color-point-mint)',
        borderRadius: '50% 40% 60% 45%', // Blob shape
        padding: '1.2rem 2.5rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    okText: {
        fontFamily: 'Jua, sans-serif',
        fontSize: '4.5rem',
        color: '#fff',
        transform: 'rotate(5deg)'
    },
    tableSelector: {
        display: 'flex',
        gap: '0.8rem',
        padding: '1rem',
        overflowX: 'auto',
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
        WebkitOverflowScrolling: 'touch'
    },
    tableBtn: {
        padding: '0.5rem 1rem',
        fontSize: '1rem',
        color: 'var(--text-main)',
        backgroundColor: '#fff',
        whiteSpace: 'nowrap'
    },
    tableBtnActive: {
        padding: '0.5rem 1rem',
        fontSize: '1rem',
        color: 'var(--text-main)',
        backgroundColor: 'var(--color-pastel-purple)',
        transform: 'translate(3px, 3px)',
        boxShadow: 'var(--shadow-flat-active)',
        whiteSpace: 'nowrap'
    },
    playArea: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem 2rem'
    },
    illustrationArea: {
        flex: 1,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '2rem'
    },
    visualContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'center',
        maxWidth: '400px'
    },
    basket: {
        width: '72px',
        height: '72px'
    },
    equationRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        width: '100%',
        justifyContent: 'center',
        marginBottom: '2rem'
    },
    numberBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '90px' // Match slot height
    },
    numberText: {
        fontSize: '4.5rem',
        color: 'var(--text-main)',
        lineHeight: 1
    },
    operator: {
        fontSize: '3.5rem',
        color: 'var(--border-color)',
        fontWeight: '900'
    },
    slot: {
        width: '90px',
        height: '90px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
    },
    slotWrong: {
        animation: 'bounce-jelly 0.3s ease'
    },
    questionMark: {
        color: 'var(--text-muted)',
        fontSize: '3rem',
        opacity: 0.5
    },
    optionsArea: {
        display: 'flex',
        justifyContent: 'center',
        gap: '1.2rem',
        padding: '2rem',
        borderTop: 'var(--border-width) solid var(--border-color)',
        backgroundColor: 'rgba(255,255,255,0.8)'
    },
    optionChip: {
        width: '75px',
        height: '75px',
        fontSize: '2.5rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'var(--text-main)'
    }
};

// Flat illustration palette (no outlines, solid fills)
const FLAT = {
    appleRed: '#F2665E',
    appleShine: '#FF9A8F',
    leaf: '#5DBB7C',
    stem: '#8A5A3B',
    basketBack: '#C98A4E',
    basketFront: '#E8A863',
    basketBand: '#D69452',
    basketRim: '#F5C27F'
};

// Apple slots stacked as a pyramid: 4 on the bottom, 3 in the middle, 2 on top
const APPLE_ROWS = [
    { y: 32, max: 4 },
    { y: 21, max: 3 },
    { y: 10, max: 2 }
];

function getApplePositions(count) {
    const positions = [];
    let remaining = count;
    for (const row of APPLE_ROWS) {
        const n = Math.min(remaining, row.max);
        const startX = 32 - ((n - 1) * 12) / 2;
        for (let k = 0; k < n; k++) positions.push({ x: startX + k * 12, y: row.y });
        remaining -= n;
        if (remaining <= 0) break;
    }
    return positions;
}

function AppleBasket({ count }) {
    const apples = getApplePositions(count);
    return (
        <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
            {/* back of basket */}
            <path d="M6 36 H58 L54 40 H10 Z" fill={FLAT.basketBack} />
            {/* apples sit on the rim so every one stays countable */}
            {apples.map((a, idx) => (
                <g key={idx} transform={`translate(${a.x} ${a.y})`}>
                    <circle r="5.5" fill={FLAT.appleRed} />
                    <circle cx="-2" cy="-2" r="1.6" fill={FLAT.appleShine} />
                    <rect x="-0.6" y="-8" width="1.2" height="3" rx="0.6" fill={FLAT.stem} />
                    <ellipse cx="2.3" cy="-6.8" rx="2.3" ry="1.1" fill={FLAT.leaf} transform="rotate(-25 2.3 -6.8)" />
                </g>
            ))}
            {/* front of basket */}
            <path d="M4 38 H60 L55 58 Q54 62 50 62 H14 Q10 62 9 58 Z" fill={FLAT.basketFront} />
            <rect x="7" y="46" width="50" height="4" fill={FLAT.basketBand} />
            <rect x="9" y="54" width="46" height="3" fill={FLAT.basketBand} />
            <rect x="2" y="36" width="60" height="5" rx="2.5" fill={FLAT.basketRim} />
        </svg>
    );
}
