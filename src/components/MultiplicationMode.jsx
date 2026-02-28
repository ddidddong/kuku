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

    // Render Flat Fill Baskets and Apples
    const renderVisuals = () => {
        const displayGroups = Math.min(num2, 9);
        const dotsPerGroup = Math.min(num1, 9);

        return (
            <div style={styles.visualContainer}>
                {Array.from({ length: displayGroups }).map((_, i) => (
                    <div key={i} style={styles.basket} className="animate-pop-fast">
                        <div style={styles.applesContainer}>
                            {Array.from({ length: dotsPerGroup }).map((_, j) => (
                                <div key={j} style={styles.apple} />
                            ))}
                        </div>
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
        border: '4px solid var(--border-color)',
        borderRadius: '50% 40% 60% 45%', // Blob shape
        padding: '1.2rem 2.5rem',
        boxShadow: 'var(--shadow-flat)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    okText: {
        fontFamily: 'Jua, sans-serif',
        fontSize: '4.5rem',
        color: '#fff',
        textShadow: '4px 4px 0px var(--border-color)',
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
        width: '50px',
        height: '45px',
        backgroundColor: 'var(--color-pastel-orange)', // Flat filled color
        border: '3px solid var(--border-color)',
        borderRadius: '10px 10px 24px 24px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingBottom: '8px',
        position: 'relative',
        boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.1)' // inner depth to look like a toy bin
    },
    applesContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '2px',
        width: '100%',
        padding: '0 4px'
    },
    apple: {
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: 'var(--color-point-magenta)', // vivid red apples
        border: '1.5px solid var(--border-color)'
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
