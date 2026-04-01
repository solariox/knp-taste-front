import {useLazyQuery} from "@apollo/client/react";
import {SEARCH_POKEMON} from "@/app/features/pokedex/queries/searchPokemonQuery";

export function usePokedexApollo() {
    const [searchPokemon, { data, loading, error }] = useLazyQuery(SEARCH_POKEMON);
    return {
        search: (name: string) => searchPokemon({ variables: { name } }),
        loading,
        error: error?.message,
        pokemons: data?.pokemon ? [data.pokemon] : [],
    };
}

export default usePokedexApollo;