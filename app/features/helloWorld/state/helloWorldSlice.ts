import { createSlice } from '@reduxjs/toolkit';

interface HelloWorldState {
    message: string;
}

const initialState: HelloWorldState = {
    message: 'hello world',
};

const helloWorldSlice = createSlice({
    name: 'helloWorld',
    initialState,
    reducers: {
        sayGoodbye: (state) => {
            state.message = 'goodbye world';
        },
    },
});

export const { sayGoodbye } = helloWorldSlice.actions;
export default helloWorldSlice.reducer;
