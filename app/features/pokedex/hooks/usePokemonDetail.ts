import { useEffect, useState } from 'react';

import type { Pokemon } from '../state/pokedexSlice';
import type {
    EvolutionChainNode,
    EvolutionChainResponse,
    PokemonApiDetailsResponse,
    PokemonDetail,
    PokemonSpeciesResponse,
} from '../types/PokemonDetail.types';

function extractEvolutionNames(chain: EvolutionChainNode): string[] {
    return [
        chain.species.name,
        ...chain.evolves_to.flatMap((nextEvolution) => extractEvolutionNames(nextEvolution)),
    ];
}

async function fetchPokemonDetail(name: string): Promise<PokemonDetail> {
    const pokemonResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);

    if (!pokemonResponse.ok) {
        throw new Error('Failed to load pokemon details');
    }

    const pokemonData: PokemonApiDetailsResponse = await pokemonResponse.json();
    const speciesResponse = await fetch(pokemonData.species.url);

    if (!speciesResponse.ok) {
        throw new Error('Failed to load pokemon species');
    }

    const speciesData: PokemonSpeciesResponse = await speciesResponse.json();

    let evolutionChain: string[] = [];
    if (speciesData.evolution_chain?.url) {
        const evolutionResponse = await fetch(speciesData.evolution_chain.url);
        if (evolutionResponse.ok) {
            const evolutionData: EvolutionChainResponse = await evolutionResponse.json();
            evolutionChain = extractEvolutionNames(evolutionData.chain);
        }
    }

    const englishFlavorText = speciesData.flavor_text_entries.find(
        (entry) => entry.language.name === 'en'
    );
    const englishGenus = speciesData.genera.find((entry) => entry.language.name === 'en');

    return {
        name: pokemonData.name,
        image:
            pokemonData.sprites.other?.['official-artwork']?.front_default ??
            pokemonData.sprites.front_default ??
            null,
        types: pokemonData.types.map((type) => type.type.name),
        height: pokemonData.height,
        weight: pokemonData.weight,
        baseExperience: pokemonData.base_experience,
        abilities: pokemonData.abilities.map((ability) => ability.ability.name),
        moves: pokemonData.moves.map((move) => move.move.name),
        stats: pokemonData.stats.map((stat) => ({
            name: stat.stat.name,
            value: stat.base_stat,
        })),
        color: speciesData.color?.name ?? null,
        habitat: speciesData.habitat?.name ?? null,
        shape: speciesData.shape?.name ?? null,
        genus: englishGenus?.genus ?? null,
        description: englishFlavorText
            ? englishFlavorText.flavor_text.replace(/[\n\f]/g, ' ')
            : null,
        evolvesFrom: speciesData.evolves_from_species?.name ?? null,
        evolutionChain,
    };
}

export function usePokemonDetail(pokemon: Pokemon | null) {
    const [details, setDetails] = useState<PokemonDetail | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!pokemon) {
            setDetails(null);
            setError(null);
            setLoading(false);
            return;
        }

        let active = true;
        setLoading(true);
        setError(null);

        fetchPokemonDetail(pokemon.name)
            .then((nextDetails) => {
                if (active) {
                    setDetails(nextDetails);
                }
            })
            .catch(() => {
                if (active) {
                    setError('Impossible de charger les détails du Pokémon.');
                    setDetails(null);
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [pokemon]);

    return { details, loading, error };
}
