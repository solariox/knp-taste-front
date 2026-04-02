import { View, Image, Text, Pressable, StyleSheet } from 'react-native';

import type { Pokemon } from '../state/pokedexSlice';

export function PokemonCard({
    pokemon,
    onPress,
    onToggleFavorite,
    onRemove,
}: {
    pokemon: Pokemon;
    onPress: () => void;
    onToggleFavorite: () => void;
    onRemove: () => void;
}) {
    return (
        <Pressable style={styles.card} onPress={onPress}>
            <Pressable
                style={styles.favoriteButton}
                onPress={(event) => {
                    event.stopPropagation();
                    onToggleFavorite();
                }}
            >
                <Text style={styles.favoriteIcon}>
                    {pokemon.favorite ? '❤️' : '🤍'}
                </Text>
            </Pressable>
            <Pressable
                style={styles.deleteButton}
                onPress={(event) => {
                    event.stopPropagation();
                    onRemove();
                }}
            >
                <Text style={styles.deleteIcon}>🗑️</Text>
            </Pressable>
            <Image
                source={{ uri: pokemon.sprites?.front_default }}
                style={styles.image}
            />
            <Text style={styles.title}>{pokemon.name}</Text>
            <View style={styles.typesContainer}>
                {pokemon.types?.map((t) => (
                    <View key={t.type.name} style={styles.typeTag}>
                        <Text style={styles.typeText}>{t.type.name}</Text>
                    </View>
                ))}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '48%',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
        position: 'relative',
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    favoriteButton: {
        position: 'absolute',
        top: 8,
        left: 8,
        zIndex: 10,
    },
    favoriteIcon: {
        fontSize: 20,
    },
    deleteButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 10,
    },
    deleteIcon: {
        fontSize: 20,
    },
    image: {
        width: 80,
        height: 80,
        marginVertical: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
        textTransform: 'capitalize',
    },
    typesContainer: {
        flexDirection: 'row',
        gap: 4,
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    typeTag: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    typeText: {
        fontSize: 12,
        textTransform: 'capitalize',
    },
});
