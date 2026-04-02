import {
    ActivityIndicator,
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { usePokemonDetail } from '../hooks/usePokemonDetail';
import type { Pokemon } from '../state/pokedexSlice';
type PokemonModalProps = {
    pokemon: Pokemon | null;
    onClose: () => void;
    onToggleFavorite: (name: string) => void;
    onRemove: (name: string) => void;
};

function normalizeLabel(value: string) {
    return value.replace(/-/g, ' ');
}

export function PokemonModal({
    pokemon,
    onClose,
    onToggleFavorite,
    onRemove,
}: PokemonModalProps) {
    const { details, loading, error } = usePokemonDetail(pokemon);
    const modalPokemon = details ?? pokemon;

    return (
        <Modal
            visible={pokemon !== null}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Pressable style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeText}>✕</Text>
                    </Pressable>

                    {modalPokemon ? (
                        <ScrollView
                            style={styles.scrollView}
                            contentContainerStyle={styles.scrollContent}
                            showsVerticalScrollIndicator={false}
                        >
                            <Text style={styles.modalTitle}>{modalPokemon.name.toUpperCase()}</Text>

                            <View style={styles.imageContainer}>
                                {details?.image ?? pokemon?.sprites?.front_default ? (
                                    <Image
                                        source={{
                                            uri:
                                                details?.image ??
                                                pokemon?.sprites?.front_default ??
                                                undefined,
                                        }}
                                        style={styles.bigImage}
                                    />
                                ) : null}
                                {details?.genus ? (
                                    <Text style={styles.subtitle}>{details.genus}</Text>
                                ) : null}
                            </View>

                            {loading ? (
                                <View style={styles.loadingContainer}>
                                    <ActivityIndicator size="large" color="#007AFF" />
                                    <Text style={styles.loadingText}>Chargement des détails…</Text>
                                </View>
                            ) : null}

                            {error ? <Text style={styles.errorText}>{error}</Text> : null}

                            <View style={styles.infoSection}>
                                <Text style={styles.label}>Types</Text>
                                <View style={styles.typesGrid}>
                                    {(details?.types ?? pokemon?.types?.map((type) => type.type.name)).map(
                                        (type) => (
                                            <View key={type} style={styles.typeTagLarge}>
                                                <Text style={styles.typeTextLarge}>
                                                    {normalizeLabel(type)}
                                                </Text>
                                            </View>
                                        )
                                    )}
                                </View>
                            </View>

                            {details?.description ? (
                                <View style={styles.infoSection}>
                                    <Text style={styles.label}>Description</Text>
                                    <Text style={styles.description}>{details.description}</Text>
                                </View>
                            ) : null}

                            <View style={styles.metricsRow}>
                                <View style={styles.metricCard}>
                                    <Text style={styles.metricLabel}>Taille</Text>
                                    <Text style={styles.metricValue}>
                                        {details?.height ? `${(details.height / 10).toFixed(1)} m` : '—'}
                                    </Text>
                                </View>
                                <View style={styles.metricCard}>
                                    <Text style={styles.metricLabel}>Poids</Text>
                                    <Text style={styles.metricValue}>
                                        {details?.weight ? `${(details.weight / 10).toFixed(1)} kg` : '—'}
                                    </Text>
                                </View>
                                <View style={styles.metricCard}>
                                    <Text style={styles.metricLabel}>XP</Text>
                                    <Text style={styles.metricValue}>
                                        {details?.baseExperience ?? '—'}
                                    </Text>
                                </View>
                            </View>

                            {details ? (
                                <View style={styles.infoSection}>
                                    <Text style={styles.label}>Profil</Text>
                                    <View style={styles.metaGrid}>
                                        {details.color ? (
                                            <View style={styles.metaChip}>
                                                <Text style={styles.metaText}>
                                                    Couleur: {normalizeLabel(details.color)}
                                                </Text>
                                            </View>
                                        ) : null}
                                        {details.habitat ? (
                                            <View style={styles.metaChip}>
                                                <Text style={styles.metaText}>
                                                    Habitat: {normalizeLabel(details.habitat)}
                                                </Text>
                                            </View>
                                        ) : null}
                                        {details.shape ? (
                                            <View style={styles.metaChip}>
                                                <Text style={styles.metaText}>
                                                    Forme: {normalizeLabel(details.shape)}
                                                </Text>
                                            </View>
                                        ) : null}
                                        {details.evolvesFrom ? (
                                            <View style={styles.metaChip}>
                                                <Text style={styles.metaText}>
                                                    Pré-évolution: {normalizeLabel(details.evolvesFrom)}
                                                </Text>
                                            </View>
                                        ) : null}
                                    </View>
                                </View>
                            ) : null}

                            {details?.abilities.length ? (
                                <View style={styles.infoSection}>
                                    <Text style={styles.label}>Capacités</Text>
                                    <View style={styles.metaGrid}>
                                        {details.abilities.map((ability) => (
                                            <View key={ability} style={styles.metaChip}>
                                                <Text style={styles.metaText}>
                                                    {normalizeLabel(ability)}
                                                </Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            ) : null}

                            {details?.evolutionChain.length ? (
                                <View style={styles.infoSection}>
                                    <Text style={styles.label}>Évolutions</Text>
                                    <View style={styles.evolutionRow}>
                                        {details.evolutionChain.map((evolutionName) => (
                                            <View key={evolutionName} style={styles.evolutionChip}>
                                                <Text style={styles.evolutionText}>
                                                    {normalizeLabel(evolutionName)}
                                                </Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            ) : null}

                            {details?.stats.length ? (
                                <View style={styles.infoSection}>
                                    <Text style={styles.label}>Stats</Text>
                                    {details.stats.map((stat) => (
                                        <View key={stat.name} style={styles.statRow}>
                                            <Text style={styles.statName}>
                                                {normalizeLabel(stat.name)}:
                                            </Text>
                                            <View style={styles.statBar}>
                                                <View
                                                    style={[
                                                        styles.statFill,
                                                        {
                                                            width: `${Math.min(
                                                                (stat.value / 150) * 100,
                                                                100
                                                            )}%`,
                                                        },
                                                    ]}
                                                />
                                            </View>
                                            <Text style={styles.statValue}>{stat.value}</Text>
                                        </View>
                                    ))}
                                </View>
                            ) : null}

                            {details?.moves.length ? (
                                <View style={styles.infoSection}>
                                    <Text style={styles.label}>Quelques attaques</Text>
                                    <View style={styles.metaGrid}>
                                        {details.moves.slice(0, 8).map((move) => (
                                            <View key={move} style={styles.metaChip}>
                                                <Text style={styles.metaText}>
                                                    {normalizeLabel(move)}
                                                </Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            ) : null}

                            <View style={styles.buttonRow}>
                                <Pressable
                                    style={styles.actionButton}
                                    onPress={() => {
                                        onToggleFavorite(modalPokemon.name);
                                        onClose();
                                    }}
                                >
                                    <Text style={styles.actionButtonText}>
                                        {pokemon?.favorite ? '❤️' : '🤍'} Favoris
                                    </Text>
                                </Pressable>
                                <Pressable
                                    style={[styles.actionButton, styles.deleteActionButton]}
                                    onPress={() => {
                                        onRemove(modalPokemon.name);
                                        onClose();
                                    }}
                                >
                                    <Text style={styles.actionButtonText}>🗑️ Supprimer</Text>
                                </Pressable>
                            </View>
                        </ScrollView>
                    ) : null}
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    modalContent: {
        width: '100%',
        maxWidth: 420,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        position: 'relative',
        maxHeight: '88%',
    },
    scrollView: {
        marginTop: 8,
    },
    scrollContent: {
        paddingTop: 12,
        paddingBottom: 4,
    },
    closeButton: {
        position: 'absolute',
        top: 12,
        right: 12,
        zIndex: 1,
        padding: 4,
    },
    closeText: {
        fontSize: 20,
        fontWeight: '700',
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 16,
    },
    imageContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    bigImage: {
        width: 140,
        height: 140,
    },
    subtitle: {
        marginTop: 8,
        fontSize: 15,
        color: '#666',
    },
    loadingContainer: {
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    loadingText: {
        color: '#666',
    },
    errorText: {
        color: '#FF3B30',
        textAlign: 'center',
        marginBottom: 16,
    },
    infoSection: {
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 8,
    },
    value: {
        fontSize: 16,
        color: '#444',
    },
    description: {
        fontSize: 15,
        lineHeight: 22,
        color: '#444',
    },
    metricsRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },
    metricCard: {
        flex: 1,
        backgroundColor: '#f5f7fb',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 10,
        alignItems: 'center',
    },
    metricLabel: {
        fontSize: 12,
        textTransform: 'uppercase',
        color: '#6b7280',
        marginBottom: 4,
    },
    metricValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },
    typesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    metaGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    typeTagLarge: {
        backgroundColor: '#f0f0f0',
        borderRadius: 16,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    metaChip: {
        backgroundColor: '#eef4ff',
        borderRadius: 16,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    metaText: {
        fontSize: 13,
        color: '#1f2937',
        textTransform: 'capitalize',
    },
    typeTextLarge: {
        fontSize: 14,
        textTransform: 'capitalize',
    },
    evolutionRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    evolutionChip: {
        backgroundColor: '#fff3cd',
        borderRadius: 18,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    evolutionText: {
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'capitalize',
        color: '#7c5a00',
    },
    statRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    statName: {
        width: 90,
        fontSize: 13,
        textTransform: 'capitalize',
    },
    statBar: {
        flex: 1,
        height: 8,
        borderRadius: 999,
        backgroundColor: '#e5e5e5',
        overflow: 'hidden',
    },
    statFill: {
        height: '100%',
        backgroundColor: '#007AFF',
        borderRadius: 999,
    },
    statValue: {
        width: 32,
        textAlign: 'right',
        fontSize: 13,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 8,
    },
    actionButton: {
        flex: 1,
        backgroundColor: '#007AFF',
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: 'center',
    },
    deleteActionButton: {
        backgroundColor: '#FF3B30',
    },
    actionButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
});
