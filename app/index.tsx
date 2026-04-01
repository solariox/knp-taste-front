import { Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { Link } from "expo-router";

export default function Index() {
    return (
        <ScrollView style={styles.scrollContainer}>
            <View style={styles.container}>
                <Text style={styles.title}>KnpTaste</Text>
                <Text style={styles.subtitle}>Démonstrations React Native</Text>

                <View style={styles.grid}>
                    <Link href="/helloWorld" asChild>
                        <Pressable style={styles.button}>
                            <Text style={styles.buttonEmoji}>👋</Text>
                            <Text style={styles.buttonText}>Hello World</Text>
                        </Pressable>
                    </Link>

                    <Link href="/pokedex" asChild>
                        <Pressable style={styles.button}>
                            <Text style={styles.buttonEmoji}>🔴</Text>
                            <Text style={styles.buttonText}>Pokédex</Text>
                        </Pressable>
                    </Link>

                    <Link href="/catFacts" asChild>
                        <Pressable style={styles.button}>
                            <Text style={styles.buttonEmoji}>🐱</Text>
                            <Text style={styles.buttonText}>Cat Facts</Text>
                        </Pressable>
                    </Link>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1,
        backgroundColor: '#f9f9f9',
    },
    container: {
        flex: 1,
        padding: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 32,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 12,
        width: '100%',
    },
    button: {
        width: '45%',
        backgroundColor: '#007AFF',
        paddingVertical: 24,
        borderRadius: 12,
        alignItems: 'center',
        gap: 8,
    },
    buttonEmoji: {
        fontSize: 32,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
});
