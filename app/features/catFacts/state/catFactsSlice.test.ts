import catFactsReducer, {
    fetchCatFactsRequested,
    fetchCatFactsSucceeded,
    fetchCatFactsFailed,
} from './catFactsSlice';

describe('catFactsSlice', () => {
    const initialState = {
        facts: [],
        loading: false,
        error: null,
    };

    it('should handle fetchCatFactsRequested', () => {
        const state = catFactsReducer(initialState, fetchCatFactsRequested());
        expect(state).toEqual({
            facts: [],
            loading: true,
            error: null,
        });
    });

    it('should handle fetchCatFactsSucceeded', () => {
        const facts = ['Un chat dort 16h par jour', 'Les chats ronronnent'];
        const state = catFactsReducer(
            { ...initialState, loading: true },
            fetchCatFactsSucceeded(facts)
        );
        expect(state).toEqual({
            facts,
            loading: false,
            error: null,
        });
    });

    it('should handle fetchCatFactsFailed', () => {
        const error = 'Erreur de chargement';
        const state = catFactsReducer(
            { ...initialState, loading: true },
            fetchCatFactsFailed(error)
        );
        expect(state).toEqual({
            facts: [],
            loading: false,
            error,
        });
    });
});
