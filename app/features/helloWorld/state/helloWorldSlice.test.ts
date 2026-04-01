import helloWorldReducer, { sayGoodbye } from './helloWorldSlice';

describe('helloWorldSlice', () => {
    it('should return the initial state', () => {
        expect(helloWorldReducer(undefined, { type: '' })).toEqual({
            message: 'hello world',
        });
    });

    it('should handle sayGoodbye', () => {
        const initialState = { message: 'hello world' };
        const nextState = helloWorldReducer(initialState, sayGoodbye());
        expect(nextState).toEqual({ message: 'goodbye world' });
    });
});
