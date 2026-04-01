import {combineReducers, configureStore} from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './rootSaga';
import helloWorldReducer from '@/app/features/helloWorld/state/helloWorldSlice';
import catFactsReducer from '@/app/features/catFacts/state/catFactsSlice';
import pokedexReducer from '@/app/features/pokedex/state/pokedexSlice';


export const createAppStore = (runSaga = true) => {
    const sagaMiddleware = createSagaMiddleware();

    const rootReducer = combineReducers({
        helloWorld: helloWorldReducer,
        catFacts: catFactsReducer,
        pokedex: pokedexReducer,
    });


    const store = configureStore({
        reducer: rootReducer,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(sagaMiddleware),
    });

    if (runSaga) {
        sagaMiddleware.run(rootSaga);
    }

    return store;
};

export type AppStore = ReturnType<typeof createAppStore>;
export type AppState = ReturnType<AppStore['getState']>;
