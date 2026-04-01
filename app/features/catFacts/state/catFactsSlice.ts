import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CatFactsState = {
    facts: string[];
    loading: boolean;
    error: string | null;
};

const initialState: CatFactsState = {
    facts: [],
    loading: false,
    error: null,
};

const catFactsSlice = createSlice({
    name: 'catFacts',
    initialState,
    reducers: {
        fetchCatFactsRequested: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchCatFactsSucceeded: (state, action: PayloadAction<string[]>) => {
            state.loading = false;
            state.facts = action.payload;
        },
        fetchCatFactsFailed: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const {
    fetchCatFactsRequested,
    fetchCatFactsSucceeded,
    fetchCatFactsFailed,
} = catFactsSlice.actions;

export default catFactsSlice.reducer;
