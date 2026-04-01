import {all} from 'redux-saga/effects';
import {watchCatFacts} from "@/app/features/catFacts/state/catFactsSaga";
import {pokedexSaga} from "@/app/features/pokedex/state/pokedexSaga";

export default function* rootSaga() {
    yield all([
        watchCatFacts(),
        pokedexSaga()
    ]);
}
