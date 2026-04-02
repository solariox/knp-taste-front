import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Pokemon {
    name: string;
    sprites: { front_default: string };
    types: { type: { name: string } }[];
    height?: number;
    weight?: number;
    stats?: { base_stat: number; stat: { name: string } }[];
    favorite?: boolean;
}

interface PokedexState {
    loading: boolean;
    error: string | null;
    pokemons: Pokemon[];
}

const initialState: PokedexState = {
    loading: false,
    error: null,
    pokemons: [],
};

const pokedexSlice = createSlice({
    name: 'pokedex',
    initialState,
    reducers: {
        searchPokemonRequested(state, _action: PayloadAction<string>) {
            state.loading = true;
            state.error = null;
        },
        searchPokemonSucceeded(state, action: PayloadAction<Pokemon>) {
            state.loading = false;
            state.pokemons.unshift(action.payload);
        },
        searchPokemonFailed(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        toggleFavorite(state, action: PayloadAction<string>) {
            const name = action.payload;
            const pokemon = state.pokemons.find(p => p.name === name);
            if (pokemon) {
                pokemon.favorite = !pokemon.favorite;
            }
        },
        removePokemon(state, action: PayloadAction<string>) {
            state.pokemons = state.pokemons.filter(p => p.name !== action.payload);
        }
    },
});

export const {
    searchPokemonRequested,
    searchPokemonSucceeded,
    searchPokemonFailed,
    toggleFavorite,
    removePokemon
} = pokedexSlice.actions;

export default pokedexSlice.reducer;
