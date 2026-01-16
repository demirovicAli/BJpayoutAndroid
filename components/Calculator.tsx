import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { calculatePayout } from '../utils/logic';
import NumKeypad from './NumKeypad';

export default function Calculator() {
    const [bet, setBet] = useState('');
    const [mode, setMode] = useState<'3:2' | '6:5'>('3:2');
    const [payout, setPayout] = useState<number | null>(null);

    const theme = Colors.classic;

    useEffect(() => {
        const betVal = parseFloat(bet);
        if (!isNaN(betVal) && betVal > 0) {
            setPayout(calculatePayout(betVal, mode));
        } else {
            setPayout(null);
        }
    }, [bet, mode]);

    const handleKeypadPress = (val: string) => {
        if (bet.length < 10) {
            // Prevent multiple dots
            if (val === '.' && bet.includes('.')) return;
            setBet(prev => prev + val);
        }
    };

    const handleClear = () => {
        setBet('');
    };

    const handleBackspace = () => {
        setBet(prev => prev.slice(0, -1));
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            {/* Top Bar with Practice Button */}
            <View style={styles.topBar}>
                <Link href="/practice" asChild>
                    <TouchableOpacity style={styles.navBtn}>
                        <Text style={styles.navBtnText}>Practice Mode →</Text>
                    </TouchableOpacity>
                </Link>
            </View>

            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.accent }]}>BJ Payout</Text>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            <View style={styles.content}>
                {/* Toggle */}
                <View style={styles.toggleContainer}>
                    <TouchableOpacity
                        style={[styles.toggleBtn, mode === '3:2' && { backgroundColor: theme.accent }]}
                        onPress={() => setMode('3:2')}
                    >
                        <Text style={[styles.toggleText, mode === '3:2' ? { color: theme.neutral } : { color: theme.surface }]}>3:2</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.toggleBtn, mode === '6:5' && { backgroundColor: theme.accent }]}
                        onPress={() => setMode('6:5')}
                    >
                        <Text style={[styles.toggleText, mode === '6:5' ? { color: theme.neutral } : { color: theme.surface }]}>6:5</Text>
                    </TouchableOpacity>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Result */}
                <View style={[styles.resultContainer, { backgroundColor: 'rgba(10,10,10,0.5)' }]}>
                    <Text style={[styles.label, { color: '#FFF' }]}>PAYOUT</Text>
                    <Text style={[styles.resultText, { color: theme.accent }]}>
                        {payout !== null ? `$${payout}` : '-'}
                    </Text>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Display (Input Area) */}
                <View style={styles.displaySection}>
                    <View style={styles.inputRow}>
                        <View style={[styles.displayBox, { backgroundColor: theme.surface, borderColor: theme.neutral }]}>
                            <Text style={[styles.displayText, { color: bet ? theme.neutral : '#CCC' }]}>
                                {bet || '0'}
                            </Text>
                        </View>
                        {/* Clear Button next to input */}
                        <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
                            <Text style={styles.clearBtnText}>CLR</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Keypad */}
                <NumKeypad
                    onPress={handleKeypadPress}
                    onClear={handleClear}
                    onBackspace={handleBackspace}
                    theme="classic"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    topBar: {
        marginTop: 30,
        alignItems: 'flex-end',
    },
    navBtn: {
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 16,
        borderWidth: 1,
        backgroundColor: 'rgba(212, 175, 55, 0.15)',
        borderColor: 'rgba(212, 175, 55, 0.3)',
    },
    navBtnText: {
        fontSize: 11,
        fontFamily: 'Inter_600SemiBold',
        color: '#D4AF37',
        letterSpacing: 0.5,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(212, 175, 55, 0.15)',
        marginVertical: 12,
    },
    header: {
        alignItems: 'center',
        marginVertical: 8,
    },
    title: {
        fontSize: 20,
        fontFamily: 'Inter_700Bold',
        textTransform: 'uppercase',
        letterSpacing: 2,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    content: {
        flex: 1,
        alignItems: 'center',
    },
    toggleContainer: {
        flexDirection: 'row',
        marginBottom: 12,
        borderRadius: 12,
        backgroundColor: 'rgba(26, 26, 26, 0.6)',
        padding: 4,
        borderWidth: 1,
        borderColor: 'rgba(42, 42, 42, 0.5)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    toggleBtn: {
        paddingVertical: 8,
        paddingHorizontal: 24,
        borderRadius: 9,
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(0,0,0,0.2)',
    },
    toggleText: {
        fontSize: 14,
        fontFamily: 'Inter_600SemiBold',
    },
    displaySection: {
        width: 250,
        marginBottom: 10,
        backgroundColor: 'rgba(15, 15, 15, 0.3)',
        padding: 12,
        borderRadius: 12,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    currency: {
        fontSize: 24,
        fontWeight: 'bold',
        marginRight: 8,
    },
    displayBox: {
        flex: 1,
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        paddingHorizontal: 12,
        borderWidth: 1,
        borderBottomWidth: 2,
        borderBottomColor: 'rgba(0,0,0,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 2,
    },
    displayText: {
        fontSize: 28,
        fontFamily: 'Inter_700Bold',
        textAlign: 'right',
    },
    clearBtn: {
        marginLeft: 8,
        paddingVertical: 10,
        paddingHorizontal: 12,
        backgroundColor: '#C0392B',
        borderRadius: 8,
        borderBottomWidth: 2,
        borderBottomColor: '#7B241D',
        shadowColor: '#C0392B',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 3,
    },
    clearBtnText: {
        color: '#FFF',
        fontSize: 11,
        fontFamily: 'Inter_700Bold',
    },
    resultContainer: {
        width: '100%',
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderWidth: 2,
        borderRadius: 14,
        alignItems: 'center',
        marginBottom: 10,
        backgroundColor: 'rgba(20, 20, 20, 0.5)',
        borderBottomWidth: 3,
        borderBottomColor: 'rgba(0,0,0,0.4)',
        shadowColor: '#D4AF37',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },
    label: {
        fontSize: 10,
        letterSpacing: 2,
        marginBottom: 6,
        fontFamily: 'Inter_600SemiBold',
    },
    resultText: {
        fontSize: 40,
        fontFamily: 'Inter_700Bold',
        textShadowColor: 'rgba(212, 175, 55, 0.4)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
});
