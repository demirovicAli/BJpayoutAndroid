import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import Calculator from '../components/Calculator';

export default function App() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <Calculator />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
