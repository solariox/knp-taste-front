import { useDispatch, useSelector } from 'react-redux';
import { fetchCatFactsRequested } from '../state/catFactsSlice.ts';
import type {AppState} from "@/app/store/configureStore.ts";

export const useCatFacts = () => {
    const dispatch = useDispatch();

    const facts = useSelector((state: AppState) => state.catFacts.facts);
    const loading = useSelector((state: AppState) => state.catFacts.loading);
    const error = useSelector((state: AppState) => state.catFacts.error);

    const handleFetchCatFacts = () => dispatch(fetchCatFactsRequested());

    return { facts, loading, error, handleFetchCatFacts };
};
