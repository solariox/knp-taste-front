import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useHelloWorld } from '@/app/features/helloWorld/hooks/useHelloWorld';
const HelloWorld: React.FC = () => {
    const { message, handleGoodbye } = useHelloWorld();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{message}</Text>
            <Pressable style={styles.button} onPress={handleGoodbye}>
                <Text style={styles.buttonText}>Say goodbye</Text>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default HelloWorld;
