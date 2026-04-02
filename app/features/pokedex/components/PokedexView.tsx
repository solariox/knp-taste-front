import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    FlatList,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { usePokedex } from '../hooks/usePokedex';
import { usePokedexApollo } from '../hooks/usePokedexApollo';
import { removePokemon, toggleFavorite, type Pokemon } from '../state/pokedexSlice';
import { PokemonCard } from './PokemonCard';
import { PokemonModal } from './PokemonModal';

const PokedexView: React.FC = () => {
    const [input, setInput] = useState('');
    const [provider, setProvider] = useState<'redux' | 'apollo'>('redux');
    const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
    const dispatch = useDispatch();

    const pokedexRedux = usePokedex();
    const pokedexApollo = usePokedexApollo();

    const pokedex = provider === 'redux' ? pokedexRedux : pokedexApollo;
    const { loading, error, pokemons, search } = pokedex;

    const handleSubmit = () => {
        if (input.trim()) search(input);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Pressable
                    style={[
                        styles.providerButton,
                        provider === 'redux' && styles.activeButton,
                    ]}
                    onPress={() => setProvider('redux')}
                >
                    <Text style={styles.buttonText}>Redux</Text>
                </Pressable>
                <Pressable
                    style={[
                        styles.providerButton,
                        provider === 'apollo' && styles.activeButton,
                    ]}
                    onPress={() => setProvider('apollo')}
                >
                    <Text style={styles.buttonText}>Apollo</Text>
                </Pressable>
            </View>

            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Nom du pokémon"
                    value={input}
                    onChangeText={setInput}
                    placeholderTextColor="#999"
                />
                <Pressable style={styles.searchButton} onPress={handleSubmit}>
                    <Text style={styles.searchButtonText}>🔍</Text>
                </Pressable>
            </View>

            {loading && <ActivityIndicator size="large" color="#007AFF" />}
            {error && <Text style={styles.error}>{error}</Text>}

            <FlatList
                data={pokemons}
                renderItem={({ item }) => (
                    <PokemonCard
                        pokemon={item}
                        onPress={() => setSelectedPokemon(item)}
                        onToggleFavorite={() => dispatch(toggleFavorite(item.name))}
                        onRemove={() => dispatch(removePokemon(item.name))}
                    />
                )}
                keyExtractor={(item) => item.name}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContent}
            />

            <PokemonModal
                pokemon={selectedPokemon}
                onClose={() => setSelectedPokemon(null)}
                onToggleFavorite={(name) => dispatch(toggleFavorite(name))}
                onRemove={(name) => {
                    dispatch(removePokemon(name));
                    setSelectedPokemon(null);
                }}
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
    header: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    providerButton: {
        flex: 1,
        paddingVertical: 10,
        backgroundColor: '#e0e0e0',
        borderRadius: 8,
        alignItems: 'center',
    },
    activeButton: {
        backgroundColor: '#007AFF',
    },
    buttonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
    },
    searchContainer: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
    },
    searchButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        paddingHorizontal: 12,
        justifyContent: 'center',
    },
    searchButtonText: {
        fontSize: 18,
    },
    error: {
        color: 'red',
        marginBottom: 12,
        textAlign: 'center',
    },
    row: {
        gap: 12,
    },
    listContent: {
        paddingBottom: 16,
    },
});

export default PokedexView;
