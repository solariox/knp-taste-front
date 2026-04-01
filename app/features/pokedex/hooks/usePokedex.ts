import { useDispatch, useSelector } from 'react-redux';
import type {AppState} from '@/app/store/configureStore';
import { searchPokemonRequested } from '../state/pokedexSlice';

export function usePokedex() {
    const dispatch = useDispatch();
    const { loading, error, pokemons } = useSelector((state: AppState) => state.pokedex);

    const search = (name: string) => {
        dispatch(searchPokemonRequested(name.toLowerCase()));
    };

    return { loading, error, pokemons, search };
}

export default usePokedex;