export type PokemonDetail = {
    name: string;
    image: string | null;
    types: string[];
    height: number | null;
    weight: number | null;
    baseExperience: number | null;
    abilities: string[];
    moves: string[];
    stats: { name: string; value: number }[];
    color: string | null;
    habitat: string | null;
    shape: string | null;
    genus: string | null;
    description: string | null;
    evolvesFrom: string | null;
    evolutionChain: string[];
};

export type PokemonApiDetailsResponse = {
    abilities: { ability: { name: string } }[];
    base_experience: number | null;
    height: number | null;
    moves: { move: { name: string } }[];
    name: string;
    species: { url: string };
    sprites: {
        other?: {
            'official-artwork'?: {
                front_default?: string | null;
            };
        };
        front_default?: string | null;
    };
    stats: { base_stat: number; stat: { name: string } }[];
    types: { type: { name: string } }[];
    weight: number | null;
};

export type PokemonSpeciesResponse = {
    color: { name: string } | null;
    evolution_chain: { url: string } | null;
    evolves_from_species: { name: string } | null;
    flavor_text_entries: { flavor_text: string; language: { name: string } }[];
    genera: { genus: string; language: { name: string } }[];
    habitat: { name: string } | null;
    shape: { name: string } | null;
};

export type EvolutionChainNode = {
    species: { name: string };
    evolves_to: EvolutionChainNode[];
};

export type EvolutionChainResponse = {
    chain: EvolutionChainNode;
};
