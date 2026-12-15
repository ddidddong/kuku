import React, { useState, useEffect, useRef } from 'react';
import { fit, fitW } from '../utils/fit';

// Space between the snack containers (px)
const PLATE_GAP_X = 12;
const PLATE_GAP_Y = 6;
import { soundManager } from '../utils/soundManager';

export default function MultiplicationMode({ onBack }) {
    const [level, setLevel] = useState(2); // table 2~9
    const [num1, setNum1] = useState(2);
    const [num2, setNum2] = useState(1);
    const [answer, setAnswer] = useState('');
    const [isCorrect, setIsCorrect] = useState(null);
    const [options, setOptions] = useState([]);
    const [showOk, setShowOk] = useState(false);
    const [snack, setSnack] = useState('apple');

    // Measure the picture area so the containers can be sized to fit the screen height
    const illustrationRef = useRef(null);
    const [area, setArea] = useState(null);
    useEffect(() => {
        const el = illustrationRef.current;
        if (!el || typeof ResizeObserver === 'undefined') return;
        const ro = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setArea((prev) => (prev && prev.w === width && prev.h === height ? prev : { w: width, h: height }));
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const generateQuestion = (forcedLevel) => {
        const activeLevel = forcedLevel || level;
        const n1 = activeLevel;
        const n2 = Math.floor(Math.random() * 9) + 1;
        setNum1(n1);
        setNum2(n2);
        // Each new flashcard shows a different snack (never the same one twice in a row)
        setSnack(prev => {
            const others = SNACK_KINDS.filter(k => k !== prev);
            return others[Math.floor(Math.random() * others.length)];
        });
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

    // Render flat-illustration plates, each holding num1 snacks
    const renderVisuals = () => {
        const displayGroups = Math.min(num2, 9);
        const itemsPerPlate = Math.min(num1, 9);
        const fitted = plateSize(displayGroups, area);

        return (
            <div style={{ ...styles.visualContainer, maxWidth: fitted.rowWidth }}>
                {Array.from({ length: displayGroups }).map((_, i) => (
                    <div key={`${snack}-${i}`} style={{ ...styles.basket, width: fitted.size, height: fitted.size }} className="animate-pop-fast">
                        <SnackPlate kind={snack} count={itemsPerPlate} />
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
                <div ref={illustrationRef} style={styles.illustrationArea}>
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
        minHeight: 0,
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
        padding: `${fit('0.5rem', 1.8, '1rem')} 1rem`,
        flexShrink: 0,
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
        minHeight: 0,
        padding: `${fit('0.25rem', 1, '1rem')} 1rem`
    },
    illustrationArea: {
        flex: 1,
        minHeight: 0,
        overflow: 'hidden',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: fit('0.4rem', 2, '2rem')
    },
    visualContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: `${PLATE_GAP_Y}px ${PLATE_GAP_X}px`,
        justifyContent: 'center',
        maxWidth: '520px'
    },
    basket: {
        flexShrink: 0
    },
    equationRow: {
        display: 'flex',
        alignItems: 'center',
        gap: fitW('0.4rem', 1.6, 2.5, '0.8rem'),
        width: '100%',
        justifyContent: 'center',
        flexShrink: 0,
        marginBottom: fit('0.4rem', 2, '2rem')
    },
    numberBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: fitW('60px', 10.5, 22, '90px') // Match slot height
    },
    numberText: {
        fontSize: fitW('2.8rem', 8.5, 14, '4.5rem'),
        color: 'var(--text-main)',
        lineHeight: 1
    },
    operator: {
        fontSize: fitW('2.2rem', 6.5, 11, '3.5rem'),
        color: 'var(--border-color)',
        fontWeight: '900'
    },
    slot: {
        width: fitW('60px', 10.5, 22, '90px'),
        height: fitW('60px', 10.5, 22, '90px'),
        flexShrink: 0,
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
        gap: fitW('0.6rem', 2.4, 4, '1.2rem'),
        padding: `${fit('0.7rem', 2.6, '2rem')} 1rem`,
        flexShrink: 0,
        borderTop: 'var(--border-width) solid var(--border-color)',
        backgroundColor: 'rgba(255,255,255,0.8)'
    },
    optionChip: {
        width: fitW('52px', 9, 18, '75px'),
        height: fitW('52px', 9, 18, '75px'),
        fontSize: fitW('1.6rem', 4.8, 8, '2.5rem'),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'var(--text-main)'
    }
};

// ---------- Flat illustration items, each in its own container (no outlines, solid fills) ----------
// apple: wooden crate · candy: candy package · cookie: glass jar
// muffin: bakery box · pencil: pencil cup · ball: toy box
const SNACK_KINDS = ['apple', 'candy', 'cookie', 'muffin', 'pencil', 'ball'];

// Item grid: up to 3 rows of up to 3; back rows are drawn first
function getGridPositions(count, rowY, colGap) {
    const cols = count <= 3 ? count : count === 4 ? 2 : 3;
    const rows = Math.ceil(count / cols);
    const positions = [];
    let remaining = count;
    for (let r = 0; r < rows; r++) {
        const n = Math.min(remaining, cols);
        const startX = 60 - ((n - 1) * colGap) / 2;
        for (let k = 0; k < n; k++) positions.push({ x: startX + k * colGap, y: rowY[r], i: positions.length });
        remaining -= n;
    }
    return positions.reverse();
}

// Pencils stand side by side in one row
function getPencilPositions(count) {
    const gap = Math.min(12, 84 / Math.max(count, 1));
    const startX = 60 - ((count - 1) * gap) / 2;
    return Array.from({ length: count }).map((_, k) => ({ x: startX + k * gap, y: 50 + (k % 3) * 4, i: k }));
}

const LAYOUT = {
    apple: { rowY: [80, 52, 24], colGap: 36, scale: 1 },
    candy: { rowY: [84, 60, 36], colGap: 32, scale: 0.9 },
    cookie: { rowY: [92, 66, 40], colGap: 32, scale: 0.85 },
    muffin: { rowY: [84, 56, 28], colGap: 36, scale: 0.95 },
    ball: { rowY: [84, 56, 28], colGap: 34, scale: 0.95 }
};

const APPLE_TONES = ['#E2322B', '#C8102E', '#F0552E'];
const CANDY_TONES = ['#FF5C8A', '#FFB020', '#2FB58A'];
const MUFFIN_CUPS = ['#7EC8E3', '#FF9EBB', '#B8A2E3'];
const PENCIL_TONES = ['#FF6B5B', '#FFC93C', '#4DB6F0', '#6CCB7A', '#A88BEB'];
const BALL_TONES = ['#FF6B5B', '#4DB6F0', '#FFC93C', '#6CCB7A'];

function Item({ kind, i }) {
    switch (kind) {
        case 'candy': {
            const c = CANDY_TONES[i % 3];
            return (
                <g>
                    <circle r="12" fill={c} />
                    <path d="M-7 -9 Q1 0 -7 9" stroke="#fff" strokeWidth="3" fill="none" opacity="0.75" strokeLinecap="round" />
                    <path d="M1 -11 Q9 0 1 11" stroke="#fff" strokeWidth="3" fill="none" opacity="0.75" strokeLinecap="round" />
                </g>
            );
        }
        case 'cookie':
            return (
                <g>
                    <circle r="15" fill="#D9984A" />
                    <circle r="12.5" fill="#E8AF62" />
                    <circle cx="-5" cy="-5" r="2.6" fill="#6B3F22" />
                    <circle cx="5" cy="-2" r="2.3" fill="#6B3F22" />
                    <circle cx="-2" cy="6" r="2.4" fill="#6B3F22" />
                    <circle cx="7" cy="7" r="1.8" fill="#6B3F22" />
                    <circle cx="-8" cy="3" r="1.6" fill="#6B3F22" />
                </g>
            );
        case 'muffin': {
            const cup = MUFFIN_CUPS[i % 3];
            return (
                <g>
                    <path d="M-12 0 H12 L9 15 H-9 Z" fill={cup} />
                    <rect x="-5" y="1" width="2.5" height="13" fill="#fff" opacity="0.35" />
                    <rect x="3" y="1" width="2.5" height="13" fill="#fff" opacity="0.35" />
                    <path d="M-15 2 C-16 -10 -6 -16 0 -16 C6 -16 16 -10 15 2 Z" fill="#9A5B34" />
                    <path d="M-11 -4 C-10 -11 -4 -13 0 -13 C4 -13 10 -11 11 -4 Q6 -7 0 -5 Q-6 -7 -11 -4 Z" fill="#FFD6E4" />
                    <circle cy="-16" r="3.5" fill="#E2322B" />
                </g>
            );
        }
        case 'pencil': {
            const c = PENCIL_TONES[i % 5];
            return (
                <g>
                    <rect x="-4" y="-26" width="8" height="62" fill={c} />
                    <rect x="-1" y="-26" width="2" height="62" fill="#fff" opacity="0.3" />
                    <path d="M-4 -26 L0 -37 L4 -26 Z" fill="#F6D7A7" />
                    <path d="M-1.4 -33 L0 -37 L1.4 -33 Z" fill={c} />
                </g>
            );
        }
        case 'ball': {
            const c = BALL_TONES[i % 4];
            return (
                <g>
                    <circle r="13" fill={c} />
                    <path d="M-13 0 Q0 -8 13 0" stroke="#fff" strokeWidth="3" fill="none" opacity="0.85" />
                    <circle cx="-5" cy="-7" r="2.5" fill="#fff" opacity="0.5" />
                </g>
            );
        }
        case 'apple':
        default:
            return (
                <g>
                    <path d="M0 -10 C7 -15 15 -10 15 0 C15 11 7 15 0 13 C-7 15 -15 11 -15 0 C-15 -10 -7 -15 0 -10 Z" fill={APPLE_TONES[i % 3]} />
                    <path d="M-9 -3 Q-8 -8 -4 -9" stroke="#fff" strokeWidth="2.6" fill="none" opacity="0.5" strokeLinecap="round" />
                    <rect x="-1" y="-17" width="2.2" height="8" rx="1.1" fill="#6B3F22" transform="rotate(10)" />
                    <path d="M2 -13 Q8 -19 13 -14 Q8 -10 2 -13 Z" fill="#7C9A45" />
                </g>
            );
    }
}

// Back part of each container (drawn behind the items)
function ContainerBack({ kind }) {
    switch (kind) {
        case 'candy':
            return (
                <g>
                    <path d="M10 10 H110 L114 112 Q114 116 110 116 H10 Q6 116 6 112 Z" fill="#FF8FB8" />
                    <path d="M10 4 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 V14 H10 Z" fill="#E8679A" />
                    <rect x="14" y="20" width="92" height="80" rx="14" fill="#FFF5F9" />
                </g>
            );
        case 'cookie':
            return (
                <g>
                    <rect x="30" y="14" width="60" height="10" rx="3" fill="#CFE6EE" />
                    <rect x="10" y="20" width="100" height="96" rx="20" fill="#E3F3F8" />
                </g>
            );
        case 'muffin':
            return (
                <g>
                    <path d="M8 40 L20 4 H100 L112 40 Z" fill="#FFD3E2" />
                    <rect x="8" y="40" width="104" height="60" fill="#FFB7CE" />
                </g>
            );
        case 'pencil':
            return <ellipse cx="60" cy="70" rx="50" ry="8" fill="#3E7FC1" />;
        case 'ball':
            return (
                <g>
                    <path d="M10 46 L4 10 H116 L110 46 Z" fill="#FFD166" />
                    <rect x="8" y="46" width="104" height="54" fill="#F4B740" />
                </g>
            );
        case 'apple':
        default:
            return (
                <g>
                    <rect x="8" y="30" width="104" height="76" rx="4" fill="#B97D3E" />
                    <rect x="8" y="50" width="104" height="4" fill="#A86E33" />
                    <rect x="8" y="72" width="104" height="4" fill="#A86E33" />
                </g>
            );
    }
}

// Front part of each container (drawn over the bottom of the items)
function ContainerFront({ kind }) {
    switch (kind) {
        case 'candy':
            return (
                <g>
                    <rect x="20" y="24" width="10" height="40" rx="5" fill="#fff" opacity="0.5" />
                    <text x="60" y="112" textAnchor="middle" fontFamily="Jua, sans-serif" fontSize="12" fill="#fff">CANDY</text>
                </g>
            );
        case 'cookie':
            return (
                <g>
                    <rect x="24" y="2" width="72" height="14" rx="5" fill="#E2725B" />
                    <rect x="24" y="12" width="72" height="4" fill="#C95A45" />
                    <rect x="18" y="30" width="9" height="56" rx="4.5" fill="#fff" opacity="0.55" />
                </g>
            );
        case 'muffin':
            return (
                <g>
                    <path d="M4 92 H116 L112 116 H8 Z" fill="#FF8FB3" />
                    <rect x="6" y="100" width="108" height="5" fill="#fff" opacity="0.7" />
                </g>
            );
        case 'pencil':
            return (
                <g>
                    <path d="M10 70 H110 L102 116 H18 Z" fill="#4D9BE6" />
                    <rect x="16" y="86" width="88" height="6" fill="#fff" opacity="0.6" />
                </g>
            );
        case 'ball':
            return (
                <g>
                    <rect x="4" y="90" width="112" height="26" rx="4" fill="#FF8C42" />
                    <circle cx="30" cy="103" r="5" fill="#fff" opacity="0.8" />
                    <rect x="44" y="100" width="20" height="6" rx="3" fill="#fff" opacity="0.8" />
                    <path d="M84 98 l4 8 l4 -8 Z" fill="#fff" opacity="0.8" />
                </g>
            );
        case 'apple':
        default:
            return (
                <g>
                    <rect x="4" y="90" width="112" height="26" rx="4" fill="#E0A866" />
                    <rect x="4" y="101" width="112" height="4" fill="#C98A4E" />
                    <rect x="16" y="92" width="6" height="22" fill="#C98A4E" />
                    <rect x="98" y="92" width="6" height="22" fill="#C98A4E" />
                </g>
            );
    }
}

// Fewer groups get drawn bigger so the items stay large and easy to count.
// When the picture area is known, shrink the containers until every one fits
// (picking the column count that gives the biggest containers).
function plateSize(groups, area) {
    const maxPx = groups <= 3 ? 160 : groups <= 6 ? 140 : 124;
    let best = { size: maxPx, cols: Math.min(groups, 3) };
    if (area && area.w > 0 && area.h > 0) {
        best = { size: 0, cols: 1 };
        for (let cols = 1; cols <= groups; cols++) {
            const rows = Math.ceil(groups / cols);
            const byW = (Math.min(area.w, 520) - PLATE_GAP_X * (cols - 1)) / cols;
            const byH = (area.h - PLATE_GAP_Y * (rows - 1)) / rows;
            const size = Math.min(maxPx, byW, byH);
            // bigger wins; on a tie, use the wider layout (fewer rows)
            if (size > best.size - 0.5) best = { size, cols };
        }
        best.size = Math.max(28, Math.floor(best.size));
    }
    const rowWidth = best.cols * best.size + (best.cols - 1) * PLATE_GAP_X + 1;
    return { size: `${best.size}px`, rowWidth: `${rowWidth}px` };
}

function SnackPlate({ kind, count }) {
    const layout = LAYOUT[kind];
    const items = kind === 'pencil' ? getPencilPositions(count) : getGridPositions(count, layout.rowY, layout.colGap);
    const scale = layout ? layout.scale : 1;
    return (
        <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
            <ContainerBack kind={kind} />
            {items.map((p) => (
                <g key={p.i} transform={`translate(${p.x} ${p.y}) scale(${scale})`}>
                    <Item kind={kind} i={p.i} />
                </g>
            ))}
            <ContainerFront kind={kind} />
        </svg>
    );
}
