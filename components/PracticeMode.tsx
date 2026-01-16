import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { calculatePayout } from '../utils/logic';
import NumKeypad from './NumKeypad';

// Helper to generate bets
const generateBet = (difficulty: 'normal' | 'hard', streak: number): number => {
    // Progressive Difficulty Levels
    // Level 1 (Streak 0-5): Very common, simple bets.
    // Level 2 (Streak 5-10): Broader range but still easy.
    // Level 3 (Streak 10+): Full random within difficulty limits.

    if (difficulty === 'normal') {
        if (streak < 5) {
            const common = [5, 10, 15, 20, 25, 50, 75, 100];
            return common[Math.floor(Math.random() * common.length)];
        } else if (streak < 15) {
            // Multiples of 5 up to 200
            const max = 200;
            const steps = max / 5; // 40
            return (Math.floor(Math.random() * steps) + 1) * 5;
        } else {
            // Full Normal: 5 to 500
            // logic: 5 * k. k=1 to 100.
            return (Math.floor(Math.random() * 100) + 1) * 5;
        }
    } else {
        // Hard Mode: 25 - 2500
        if (streak < 5) {
            const common = [25, 50, 75, 100, 150, 200, 250, 500];
            return common[Math.floor(Math.random() * common.length)];
        } else {
            // Multiples of 25 up to 2500
            // 2500 / 25 = 100 steps
            return (Math.floor(Math.random() * 100) + 1) * 25;
        }
    }
};

export default function PracticeMode() {
    const theme = Colors.modern;
    const functional = Colors.functional;

    const [difficulty, setDifficulty] = useState<'normal' | 'hard'>('normal');
    const [tableMode, setTableMode] = useState<'3:2' | '6:5'>('3:2');
    const [currentBet, setCurrentBet] = useState<number>(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');
    const [streak, setStreak] = useState(0);

    useEffect(() => {
        nextRound();
    }, []);

    const nextRound = (currentStreak = streak) => {
        const newBet = generateBet(difficulty, currentStreak);
        setCurrentBet(newBet);
        setUserAnswer('');
        setFeedback('none');
    };

    const handleDifficultyChange = (newDiff: 'normal' | 'hard') => {
        setDifficulty(newDiff);
        setStreak(0);
        setTimeout(() => nextRound(0), 0);
    };

    // Check logic - Effect driven
    useEffect(() => {
        if (!userAnswer) return;

        const val = parseFloat(userAnswer);
        const correctPayout = calculatePayout(currentBet, tableMode);

        if (!isNaN(val) && Math.abs(val - correctPayout) < 0.01) {
            // Correct!
            if (feedback !== 'correct') { // Prevent double trigger
                setFeedback('correct');
                const newStreak = streak + 1;
                setStreak(newStreak);
                setTimeout(() => nextRound(newStreak), 600); // Faster transition
            }
        }
    }, [userAnswer, currentBet, tableMode, streak]);

    const handleKeypadPress = (val: string) => {
        if (userAnswer.length < 10) {
            if (val === '.' && userAnswer.includes('.')) return;
            setUserAnswer(prev => prev + val);
        }
        // Implicit check happens in useEffect
    };

    const handleClear = () => setUserAnswer('');
    const handleBackspace = () => setUserAnswer(prev => prev.slice(0, -1));

    // Removed manual submit button as requested.

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <Link href="/" asChild>
                    <TouchableOpacity style={styles.backBtn}>
                        <Text style={{ color: theme.accent, fontSize: 16 }}>← EXIT</Text>
                    </TouchableOpacity>
                </Link>
                <View style={styles.streakContainer}>
                    <Text style={[styles.streakLabel, { color: '#888' }]}>STREAK</Text>
                    <Text style={[styles.score, { color: theme.action }]}>{streak} 🔥</Text>
                </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            <View style={styles.configRow}>
                <View style={styles.segment}>
                    <Text style={[styles.label, { color: theme.accent }]}>Table</Text>
                    <View style={styles.toggleGroup}>
                        <TouchableOpacity
                            style={[styles.smallToggle, tableMode === '3:2' && { backgroundColor: theme.surface }]}
                            onPress={() => setTableMode('3:2')}
                        >
                            <Text style={{ color: tableMode === '3:2' ? '#FFF' : theme.accent }}>3:2</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.smallToggle, tableMode === '6:5' && { backgroundColor: theme.surface }]}
                            onPress={() => setTableMode('6:5')}
                        >
                            <Text style={{ color: tableMode === '6:5' ? '#FFF' : theme.accent }}>6:5</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.segment}>
                    <Text style={[styles.label, { color: theme.accent }]}>Difficulty</Text>
                    <View style={styles.toggleGroup}>
                        <TouchableOpacity
                            style={[styles.smallToggle, difficulty === 'normal' && { backgroundColor: theme.surface }]}
                            onPress={() => handleDifficultyChange('normal')}
                        >
                            <Text style={{ color: difficulty === 'normal' ? '#FFF' : theme.accent }}>N</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.smallToggle, difficulty === 'hard' && { backgroundColor: theme.surface }]}
                            onPress={() => handleDifficultyChange('hard')}
                        >
                            <Text style={{ color: difficulty === 'hard' ? '#FFF' : theme.accent }}>H</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            <View style={styles.gameArea}>
                <Text style={[styles.betLabel, { color: '#888' }]}>BET</Text>
                <Text style={[styles.betValue, { color: '#FFF' }]}>${currentBet}</Text>

                <View style={[
                    styles.inputWrap,
                    { borderColor: theme.accent },
                    feedback === 'correct' && { borderColor: functional.correct, backgroundColor: 'rgba(46, 204, 113, 0.2)' },
                    feedback === 'incorrect' && { borderColor: functional.incorrect, backgroundColor: 'rgba(231, 76, 60, 0.2)' }
                ]}>
                    {/* Show input or '?' */}
                    <Text style={[styles.gameInput, { color: feedback === 'correct' ? functional.correct : '#FFF' }]}>
                        {userAnswer || '?'}
                    </Text>
                </View>

                <NumKeypad
                    onPress={handleKeypadPress}
                    onClear={handleClear}
                    onBackspace={handleBackspace}
                    theme="modern"
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    header: {
        marginTop: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(128, 0, 0, 0.2)',
        marginVertical: 10,
    },
    backBtn: {
        padding: 10,
    },
    streakContainer: {
        alignItems: 'center',
    },
    streakLabel: {
        fontSize: 10,
        letterSpacing: 1,
        fontWeight: '700',
    },
    score: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    configRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
        backgroundColor: 'rgba(26, 26, 26, 0.5)',
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(42, 42, 42, 0.4)',
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(0,0,0,0.3)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    segment: {
        alignItems: 'center',
    },
    label: {
        marginBottom: 6,
        fontSize: 9,
        textTransform: 'uppercase',
        fontFamily: 'Inter_600SemiBold',
        letterSpacing: 1,
    },
    toggleGroup: {
        flexDirection: 'row',
        backgroundColor: 'rgba(10, 10, 10, 0.6)',
        borderRadius: 8,
        padding: 2,
        borderWidth: 1,
        borderColor: 'rgba(26, 26, 26, 0.5)',
    },
    smallToggle: {
        paddingVertical: 7,
        paddingHorizontal: 14,
        borderRadius: 6,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.2)',
    },
    gameArea: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 40,
        marginTop: 10,
    },
    betLabel: {
        fontSize: 11,
        letterSpacing: 3,
        marginBottom: 4,
    },
    betValue: {
        fontSize: 48,
        fontFamily: 'Inter_700Bold',
        marginBottom: 16,
        textShadowColor: 'rgba(255,255,255,0.2)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 12,
    },
    inputWrap: {
        width: 200,
        height: 64,
        borderWidth: 2,
        borderRadius: 14,
        marginBottom: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(20, 20, 20, 0.5)',
        borderBottomWidth: 3,
        borderBottomColor: 'rgba(0,0,0,0.4)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 4,
    },
    gameInput: {
        fontSize: 32,
        fontFamily: 'Inter_700Bold',
    },
});
