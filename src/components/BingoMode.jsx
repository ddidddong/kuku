import React, { useState, useEffect } from 'react';
import { fit, fitW } from '../utils/fit';
import { soundManager } from '../utils/soundManager';

export default function BingoMode({ onBack }) {
    const [grid, setGrid] = useState([]); // 9 items { id, value, isMatched }
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [isBingo, setIsBingo] = useState(false);
    const [wrongCell, setWrongCell] = useState(null);

    // Initialize 3x3 Bingo
    const initGame = () => {
        // Generate 9 unique answers for tables 2~9
        const answers = new Set();
        const questionsPool = [];

        while (answers.size < 9) {
            const n1 = Math.floor(Math.random() * 8) + 2;
            const n2 = Math.floor(Math.random() * 9) + 1;
            const ans = n1 * n2;
            if (!answers.has(ans)) {
                answers.add(ans);
                questionsPool.push({ text: `${n1} × ${n2}`, answer: ans });
            }
        }

        const gridData = Array.from(answers).map((val, i) => ({
            id: i,
            value: val,
            isMatched: false
        })).sort(() => Math.random() - 0.5);

        setGrid(gridData);
        setCurrentQuestion(questionsPool[Math.floor(Math.random() * questionsPool.length)]);
        setIsBingo(false);
    };

    useEffect(() => {
        initGame();
    }, []);

    const checkBingo = (newGrid) => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
            [0, 4, 8], [2, 4, 6]           // diags
        ];
        for (let line of lines) {
            if (line.every(idx => newGrid[idx].isMatched)) return true;
        }
        return false;
    };

    const handleCellClick = (cell) => {
        if (isBingo || cell.isMatched) return;

        if (cell.value === currentQuestion.answer) {
            // Correct - Fast Reaction
            soundManager.playCorrect();
            const newGrid = grid.map(c => c.id === cell.id ? { ...c, isMatched: true } : c);
            setGrid(newGrid);

            if (checkBingo(newGrid)) {
                soundManager.playBingo();
                setIsBingo(true);
            } else {
                // Next question based on unmatched
                const unmatched = newGrid.filter(c => !c.isMatched);
                if (unmatched.length > 0) {
                    const target = unmatched[Math.floor(Math.random() * unmatched.length)];
                    let n1 = 2;
                    let n2 = target.value / 2;
                    for (let i = 2; i <= 9; i++) {
                        if (target.value % i === 0 && (target.value / i) <= 9) {
                            n1 = i;
                            n2 = target.value / i;
                            break;
                        }
                    }
                    setTimeout(() => {
                        setCurrentQuestion({ text: `${n1} × ${n2}`, answer: target.value });
                    }, 400); // Super fast 0.4s 
                }
            }
        } else {
            // Wrong
            soundManager.playWrong();
            setWrongCell(cell.id);
            setTimeout(() => setWrongCell(null), 400);
        }
    };

    return (
        <div style={styles.container}>
            {/* Vivid Confetti Overlay */}
            {isBingo && (
                <div className="confetti-overlay" style={{ zIndex: 1000 }}>
                    {Array.from({ length: 100 }).map((_, i) => {
                        const colors = ['var(--color-point-magenta)', 'var(--color-pastel-pink)', 'var(--color-point-yellow)', 'var(--color-pastel-green)', 'var(--color-pastel-purple)'];
                        const style = {
                            position: 'absolute',
                            width: '12px',
                            height: '12px',
                            backgroundColor: colors[i % colors.length],
                            borderRadius: i % 2 === 0 ? '50%' : '0',
                            top: '-20px',
                            left: `${Math.random() * 100}%`,
                            opacity: 1,
                            transform: `rotate(${Math.random() * 360}deg)`,
                            animation: `fall-fast ${Math.random() * 2 + 1}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`
                        };
                        return <div key={i} style={style} />;
                    })}
                    <style>{`
                        @keyframes fall-fast {
                            to { transform: translateY(100vh) rotate(1080deg); opacity: 0; }
                        }
                    `}</style>
                </div>
            )}

            <div style={styles.questionArea}>
                <div className="flat-card" style={styles.questionBox}>
                    <span className="font-number" style={styles.questionValue}>
                        {isBingo ? '빙고 완성!' : currentQuestion?.text || '...'}
                    </span>
                </div>
            </div>

            <div style={styles.boardArea}>
                <div style={styles.grid}>
                    {grid.map(cell => (
                        <button
                            key={cell.id}
                            className="btn-flat"
                            style={{
                                ...styles.cellBtn,
                                ...(cell.isMatched ? styles.cellMatched : {}),
                                ...(wrongCell === cell.id ? styles.cellWrong : {})
                            }}
                            onClick={() => handleCellClick(cell)}
                        >
                            {cell.isMatched ? (
                                <div className="animate-pop-fast" style={styles.stampIcon}>⭐</div>
                            ) : (
                                <span className="font-number" style={styles.cellText}>
                                    {cell.value}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {isBingo && (
                <div style={{ textAlign: 'center', padding: `0 1rem ${fit('0.6rem', 2, '1rem')}`, zIndex: 10, flexShrink: 0 }}>
                    <button className="btn-flat animate-bounce-jelly" style={styles.replayBtn} onClick={initGame}>
                        다시 하기
                    </button>
                </div>
            )}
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
    questionArea: {
        padding: `${fit('0.8rem', 3, '2rem')} 1rem ${fit('0.4rem', 1.5, '1rem')}`,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    questionBox: {
        padding: `${fit('0.2rem', 1, '1rem')} ${fit('1.5rem', 5, '3rem')}`,
        backgroundColor: 'var(--color-pastel-pink)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: 'rotate(-2deg)'
    },
    questionValue: {
        fontSize: fit('2.2rem', 6, '3.5rem'),
        lineHeight: 1.4,
        color: 'var(--text-main)'
    },
    boardArea: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 0,
        padding: `${fit('0.2rem', 1, '0.5rem')} 1rem ${fit('0.6rem', 3, '2rem')}`
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: fit('0.45rem', 1.4, '0.8rem'),
        padding: fit('0.7rem', 2.4, '1.5rem'),
        backgroundColor: 'var(--color-pastel-purple)',
        borderRadius: 'var(--border-radius-lg)',
        border: '4px solid var(--border-color)',
        boxShadow: 'var(--shadow-flat)'
    },
    cellBtn: {
        width: fitW('58px', 11, 22, '90px'),
        height: fitW('58px', 11, 22, '90px'),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    cellText: {
        fontSize: fitW('1.8rem', 5.5, 10, '3rem'),
        color: 'var(--text-main)'
    },
    cellMatched: {
        backgroundColor: 'var(--color-point-yellow)',
        border: '3px solid var(--border-color)',
        transform: 'scale(0.95)',
        boxShadow: 'inset 4px 4px 0px rgba(0,0,0,0.1)'
    },
    stampIcon: {
        fontSize: fitW('2.4rem', 7, 13, '4rem'),
        WebkitTextStroke: '3px var(--color-point-magenta)'
    },
    cellWrong: {
        backgroundColor: 'var(--color-point-coral)',
        animation: 'bounce-jelly 0.3s ease'
    },
    replayBtn: {
        padding: `${fit('0.5rem', 1.6, '1rem')} 2.5rem`,
        fontSize: fit('1.2rem', 3, '1.5rem'),
        backgroundColor: 'var(--color-point-yellow)'
    }
};
