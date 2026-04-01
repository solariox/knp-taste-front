// app/features/catFacts/components/CatFactsView.tsx
import React from 'react';
import {
    View,
    Text,
    Pressable,
    FlatList,
    ImageBackground,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useCatFacts } from '../hooks/useCatFacts';

const CatFactsView: React.FC = () => {
    const { handleFetchCatFacts, loading, facts, error } = useCatFacts();

    return (
        <View style={styles.container}>
            <Pressable style={styles.button} onPress={handleFetchCatFacts} disabled={loading}>
                {loading ? (
                    <ActivityIndicator size="small" color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Fetch cat facts</Text>
                )}
            </Pressable>

            {error && <Text style={styles.error}>{error}</Text>}

            <FlatList
                data={facts}
                renderItem={({ item }) => (
                    <ImageBackground
                        source={{
                            uri: `https://cataas.com/cat?unique=${encodeURIComponent(item)}`,
                        }}
                        style={styles.card}
                        imageStyle={styles.image}
                    >
                        <View style={styles.overlay} />
                        <Text style={styles.fact}>{item}</Text>
                    </ImageBackground>
                )}
                keyExtractor={(item, index) => index.toString()}
                numColumns={1}
                contentContainerStyle={styles.listContent}
                scrollEnabled={true}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        padding: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    error: {
        color: 'red',
        marginBottom: 12,
        textAlign: 'center',
    },
    card: {
        height: 200,
        marginBottom: 12,
        borderRadius: 8,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        borderRadius: 8,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    fact: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
        paddingHorizontal: 16,
        zIndex: 10,
    },
    listContent: {
        paddingBottom: 16,
    },
});

export default CatFactsView;
