export default interface PokemonApiResponse {
    data: {
        pokemon: {
            name: string;
            sprites: { front_default: string };
            types: { type: { name: string } }[];
        } | null;
    };
}