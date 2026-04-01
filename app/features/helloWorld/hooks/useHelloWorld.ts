import { useDispatch, useSelector } from 'react-redux';
import {sayGoodbye} from '@/app/features/helloWorld/state/helloWorldSlice';
import type {AppState} from "@/app/store/configureStore.ts";

export const useHelloWorld = () => {
    const dispatch = useDispatch();
    const message = useSelector((state: AppState) => state.helloWorld.message);

    const handleGoodbye = () => dispatch(sayGoodbye());

    return { message, handleGoodbye };
};

export default useHelloWorld;