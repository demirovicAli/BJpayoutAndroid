import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface NumKeypadProps {
    onPress: (val: string) => void;
    onClear: () => void;
    onBackspace: () => void;
    theme?: 'classic' | 'modern';
}

export default function NumKeypad({ onPress, onClear, onBackspace, theme = 'classic' }: NumKeypadProps) {
    const currentTheme = theme === 'classic' ? Colors.classic : Colors.modern;

    // Colors
    const isClassic = theme === 'classic';

    // Classic: Green/Gold. Modern: Black/Burgundy.
    // We want a "3D" Flash Casino look.
    // Classic Buttons: Gold with gradient? Or White with Gold Border?
    // Let's go with White/Off-white buttons for Classic numbers to contrast green.
    // Modern Buttons: Burgundy gradient?

    const getButtonColors = (isSpecial: boolean, isAction: boolean) => {
        if (isClassic) {
            if (isAction) return ['#D4AF37', '#B48F17']; // Gold Gradient
            if (isSpecial) return ['#1A1A1A', '#000000']; // Dark Gradient
            return ['#F9F9F9', '#E0E0E0']; // White/Silver Gradient for numbers
        } else {
            if (isAction) return ['#800000', '#500000']; // Burgundy Gradient
            if (isSpecial) return ['#C0C0C0', '#909090']; // Platinum Gradient
            return ['#2C2C2C', '#1A1A1A']; // Dark Grey Gradient for numbers
        }
    };

    const getTextColor = (isSpecial: boolean, isAction: boolean) => {
        if (isClassic) {
            if (isAction) return '#000';
            if (isSpecial) return '#D4AF37';
            return '#076324'; // Green text on white buttons
        } else {
            return '#FFF';
        }
    }

    // Layout:
    // 1 2 3
    // 4 5 6
    // 7 8 9
    // . 0 ⌫

    const rows = [
        ['1', '2', '3'],
        ['4', '5', '6'],
        ['7', '8', '9'],
        ['.', '0', '⌫'],
    ];

    const handlePress = (val: string) => {
        if (val === '⌫') {
            onBackspace();
        } else {
            onPress(val);
        }
    };

    return (
        <View style={styles.container}>
            {rows.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((item) => {
                        const isBackspace = item === '⌫';
                        const isDot = item === '.';
                        const isNumber = !isBackspace && !isDot;
                        const colors = getButtonColors(isDot || isBackspace, false); // Treat dot/backspace as special?
                        // Actually let's make numbers standard, and backspace/dot special?
                        // Or just Backspace special.

                        const bgColors = getButtonColors(isBackspace, false);
                        // Enhanced metallic colors with more depth
                        const finalColors = isBackspace ? (isClassic ? ['#D32F2F', '#B71C1C'] : ['#B71C1C', '#7F0000']) :
                            (isClassic ? ['#F5F5F5', '#BDBDBD'] : ['#424242', '#212121']);

                        const textColor = isClassic ? (isBackspace ? '#FFF' : '#1A1A1A') : '#EEEEEE';

                        return (
                            <TouchableOpacity
                                key={item}
                                activeOpacity={0.7}
                                onPress={() => handlePress(item)}
                                style={styles.btnWrapper}
                            >
                                <LinearGradient
                                    colors={finalColors as any}
                                    style={styles.btn}
                                >
                                    <Text style={[styles.btnText, { color: textColor }]}>
                                        {item}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 10,
        marginTop: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 10,
    },
    btnWrapper: {
        marginHorizontal: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    btn: {
        width: 68,
        height: 54,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        borderWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
        borderLeftColor: 'rgba(255,255,255,0.08)',
        borderRightColor: 'rgba(0,0,0,0.1)',
        borderBottomWidth: 3,
        borderBottomColor: 'rgba(0,0,0,0.3)',
    },
    btnText: {
        fontSize: 24,
        fontFamily: 'Inter_700Bold',
    },
});
