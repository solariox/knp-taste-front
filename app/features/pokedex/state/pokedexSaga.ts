import { call, put, takeLatest } from 'redux-saga/effects';
import {
    searchPokemonRequested,
    searchPokemonSucceeded,
    searchPokemonFailed,
} from './pokedexSlice';
import type PokemonApiResponse from "@/features/pokedex/types/Pokemon.types.ts";

const API_URL = 'https://graphql-pokeapi.vercel.app/api/graphql';

function fetchPokemonByName(name: string): Promise<PokemonApiResponse> {
    return fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
        query($name: String!) {
          pokemon(name: $name) {
            name
            sprites {
              front_default
            }
            types {
              type {
                name
              }
            }
          }
        }
      `,
            variables: { name },
        }),
    }).then(res => res.json());
}

function* searchPokemonWorker(action: ReturnType<typeof searchPokemonRequested>) {
    try {
        const response: PokemonApiResponse = yield call(fetchPokemonByName, action.payload);
        const pokemon = response.data?.pokemon;
        if (pokemon && !!pokemon.name) {
            yield put(searchPokemonSucceeded(pokemon));
        } else {
            yield put(searchPokemonFailed("Aucun Pokémon trouvé."));
        }
    } catch (e) {
        yield put(searchPokemonFailed("Erreur lors de la recherche."));
    }
}

export function* pokedexSaga() {
    yield takeLatest(searchPokemonRequested.type, searchPokemonWorker);
}
