import reducer, {
    searchPokemonRequested,
    searchPokemonSucceeded,
    searchPokemonFailed,
} from './pokedexSlice';

const initialState = {
    loading: false,
    error: null,
    pokemons: [],
};

const fakePokemon = {
    name: 'pikachu',
    sprites: { front_default: 'pikachu.png' },
    types: [{ type: { name: 'electric' } }],
};

describe('pokedexSlice', () => {
    it('should handle searchPokemonRequested', () => {
        const state = reducer(initialState, searchPokemonRequested('pikachu'));
        expect(state).toEqual({
            ...initialState,
            loading: true,
            error: null,
        });
    });

    it('should handle searchPokemonSucceeded', () => {
        const state = reducer(
            { ...initialState, loading: true },
            searchPokemonSucceeded(fakePokemon)
        );
        expect(state.loading).toBe(false);
        expect(state.pokemons[0]).toEqual(fakePokemon);
    });

    it('should handle searchPokemonFailed', () => {
        const state = reducer(
            { ...initialState, loading: true },
            searchPokemonFailed('not found')
        );
        expect(state.loading).toBe(false);
        expect(state.error).toBe('not found');
    });

    it('should handle removePokemon', () => {
        const stateWithPokemons = {
            ...initialState,
            pokemons: [
                fakePokemon,
                { ...fakePokemon, name: 'bulbasaur' },
            ],
        };
        const state = reducer(stateWithPokemons, { type: 'pokedex/removePokemon', payload: 'pikachu' });
        expect(state.pokemons).toHaveLength(1);
        expect(state.pokemons[0].name).toBe('bulbasaur');
    });

    it('should handle toggleFavorite', () => {
        const stateWithPokemons = {
            ...initialState,
            pokemons: [
                { ...fakePokemon, favorite: false },
            ],
        };

        const state = reducer(stateWithPokemons, { type: 'pokedex/toggleFavorite', payload: 'pikachu' });
        expect(state.pokemons[0].favorite).toBe(true);

        const state2 = reducer(state, { type: 'pokedex/toggleFavorite', payload: 'pikachu' });
        expect(state2.pokemons[0].favorite).toBe(false);
    });

});
