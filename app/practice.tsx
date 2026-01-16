import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import PracticeMode from '../components/PracticeMode';

export default function PracticeScreen() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <PracticeMode />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
