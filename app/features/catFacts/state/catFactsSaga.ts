import { call, put, takeLatest } from 'redux-saga/effects';
import {
    fetchCatFactsFailed,
    fetchCatFactsRequested,
    fetchCatFactsSucceeded,
} from './catFactsSlice.ts';

type CatFactApiResponse = {
    data: Array<{ fact: string }>;
};

function fetchFactsApi(): Promise<CatFactApiResponse> {
    return fetch('https://catfact.ninja/facts?limit=5').then((res) => {
        if (!res.ok) throw new Error('Failed to fetch cat facts');
        return res.json();
    });
}

function* fetchCatFactsWorker() {
    try {
        const response: CatFactApiResponse = yield call(fetchFactsApi);
        const facts = response.data.map((item) => item.fact);
        yield put(fetchCatFactsSucceeded(facts));
    } catch {
        yield put(fetchCatFactsFailed('Unable to fetch cat facts.'));
    }
}

export function* watchCatFacts() {
    yield takeLatest(fetchCatFactsRequested.type, fetchCatFactsWorker);
}
