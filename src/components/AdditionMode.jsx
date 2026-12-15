import React, { useState, useEffect } from 'react';
import { fit, fitW } from '../utils/fit';
import { soundManager } from '../utils/soundManager';

export default function AdditionMode({ onBack }) {
    const [level, setLevel] = useState(1); // 1: <10, 2: >10, 3: carry
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [answer, setAnswer] = useState('');
    const [isCorrect, setIsCorrect] = useState(null);
    const [options, setOptions] = useState([]);
    const [showOk, setShowOk] = useState(false);

    const generateQuestion = () => {
        let n1, n2;
        if (level === 1) {
            n1 = Math.floor(Math.random() * 5) + 1;
            n2 = Math.floor(Math.random() * 4) + 1;
        } else if (level === 2) {
            n1 = Math.floor(Math.random() * 10) + 10;
            n2 = Math.floor(Math.random() * 9) + 1;
        } else {
            n1 = Math.floor(Math.random() * 9) + 7;
            n2 = Math.floor(Math.random() * 9) + 6;
        }
        setNum1(n1);
        setNum2(n2);
        setAnswer('');
        setIsCorrect(null);
        setShowOk(false);

        // Generate choices
        const correctAns = n1 + n2;
        const opts = new Set([correctAns]);
        while (opts.size < 4) {
            let offset = Math.floor(Math.random() * 5) + 1;
            opts.add(Math.random() > 0.5 ? correctAns + offset : Math.abs(correctAns - offset));
        }
        setOptions(Array.from(opts).sort(() => Math.random() - 0.5));
    };

    useEffect(() => {
        generateQuestion();
    }, [level]);

    const handleSelectOption = (num) => {
        if (isCorrect) return; // already solved
        setAnswer(num);
        if (num === num1 + num2) {
            soundManager.playCorrect();
            setIsCorrect(true);
            setShowOk(true); // Trigger fast OK popup
            setTimeout(() => {
                generateQuestion();
            }, 800); // Fast tempo
        } else {
            soundManager.playWrong();
            setIsCorrect(false);
            setTimeout(() => setAnswer(''), 500);
        }
    };

    // Render Thick Solid Dots
    const renderDots = (count, color) => {
        const displayCount = Math.min(count, 20);
        return (
            <div style={styles.dotContainer}>
                {Array.from({ length: displayCount }).map((_, i) => (
                    <div key={i} style={{ ...styles.dot, backgroundColor: color }} className="animate-pop-fast" />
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

            {/* Level Selector */}
            <div style={styles.levelSelector}>
                <button className={`btn-flat ${level === 1 ? 'active' : ''}`} style={level === 1 ? styles.levelBtnActive : styles.levelBtn} onClick={() => setLevel(1)}>1단계</button>
                <button className={`btn-flat ${level === 2 ? 'active' : ''}`} style={level === 2 ? styles.levelBtnActive : styles.levelBtn} onClick={() => setLevel(2)}>2단계</button>
                <button className={`btn-flat ${level === 3 ? 'active' : ''}`} style={level === 3 ? styles.levelBtnActive : styles.levelBtn} onClick={() => setLevel(3)}>3단계</button>
            </div>

            {/* Play Area */}
            <div style={styles.playArea}>
                <div style={styles.equationRow}>
                    <div style={styles.numberBox}>
                        <span className="font-number" style={{ ...styles.numberText, color: 'var(--color-point-magenta)' }}>{num1}</span>
                        {renderDots(num1, 'var(--color-point-magenta)')}
                    </div>

                    <span style={styles.operator}>+</span>

                    <div style={styles.numberBox}>
                        <span className="font-number" style={{ ...styles.numberText, color: 'var(--color-pastel-purple)' }}>{num2}</span>
                        {renderDots(num2, 'var(--color-pastel-purple)')}
                    </div>

                    <span style={styles.operator}>=</span>

                    <div style={{ ...styles.slot, ...(isCorrect === false ? styles.slotWrong : {}) }} className="slot-flat">
                        {answer !== '' && (
                            <div className="btn-flat animate-pop-fast" style={{ ...styles.optionChip, width: '100%', height: '100%', backgroundColor: isCorrect ? 'var(--color-point-mint)' : isCorrect === false ? 'var(--color-point-coral)' : 'var(--color-point-yellow)' }}>
                                <span className="font-number">{answer}</span>
                            </div>
                        )}
                        {answer === '' && <span className="font-number" style={styles.questionMark}>?</span>}
                    </div>
                </div>
            </div>

            {/* Card UI (Bottom Options - Solid Fat Cards) */}
            <div style={styles.optionsArea}>
                {options.map((opt, i) => (
                    <button
                        key={i}
                        className="btn-flat"
                        style={{ ...styles.optionChip, backgroundColor: 'var(--color-point-yellow)' }}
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
        minHeight: 0,
        position: 'relative' // For absolute popup
    },
    okPopup: {
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 100,
        pointerEvents: 'none'
    },
    okBlob: {
        backgroundColor: 'var(--color-point-mint)',
        borderRadius: '50% 40% 60% 45%', // Blob shape
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    okText: {
        fontFamily: 'Jua, sans-serif',
        fontSize: '4rem',
        color: '#fff',
        transform: 'rotate(-5deg)'
    },
    levelSelector: {
        display: 'flex',
        justifyContent: 'center',
        gap: '0.8rem',
        padding: `${fit('0.5rem', 1.8, '1rem')} 1rem`,
    },
    levelBtn: {
        padding: '0.5rem 1.2rem',
        fontSize: '1rem',
        color: 'var(--text-main)',
        backgroundColor: '#fff'
    },
    levelBtnActive: {
        padding: '0.5rem 1.2rem',
        fontSize: '1rem',
        color: 'var(--text-main)',
        backgroundColor: 'var(--color-point-yellow)',
        transform: 'translate(3px, 3px)',
        boxShadow: 'var(--shadow-flat-active)'
    },
    playArea: {
        flex: 1,
        minHeight: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // leave room under the numbers for the dots
        padding: `${fit('0.5rem', 2, '2rem')} 0.75rem ${fit('3.5rem', 12, '6.5rem')}`
    },
    equationRow: {
        display: 'flex',
        alignItems: 'center',
        gap: fitW('0.3rem', 2, 2.5, '1rem'),
        width: '100%',
        justifyContent: 'center'
    },
    numberBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        minWidth: fitW('52px', 9, 16, '70px'),
        height: fitW('64px', 11, 22, '90px') // Match slot height for perfect alignment
    },
    numberText: {
        fontSize: fitW('2.6rem', 8, 13, '4rem'),
        color: 'var(--text-main)',
        lineHeight: 1
    },
    operator: {
        fontSize: fitW('2rem', 6, 10, '3rem'),
        color: 'var(--border-color)',
        fontWeight: '900'
    },
    dotContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: fit('4px', 0.7, '6px'),
        width: fitW('52px', 9, 16, '70px'),
        justifyContent: 'center',
        position: 'absolute',
        top: '100%',
        marginTop: '0.5rem'
    },
    dot: {
        width: fit('8px', 1.4, '12px'),
        height: fit('8px', 1.4, '12px'),
        borderRadius: '50%' // Flat solid dots, no outline
    },
    slot: {
        width: fitW('64px', 11, 22, '90px'),
        height: fitW('64px', 11, 22, '90px'),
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
        gap: fitW('0.6rem', 3, 4, '1.5rem'),
        padding: `${fit('0.8rem', 3, '2rem')} 1rem`,
        borderTop: 'var(--border-width) solid var(--border-color)',
        backgroundColor: 'var(--color-pastel-orange)'
    },
    optionChip: {
        width: fitW('54px', 9.5, 18, '75px'),
        height: fitW('54px', 9.5, 18, '75px'),
        fontSize: fitW('1.7rem', 5, 8, '2.5rem'),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'var(--text-main)'
    }
};
