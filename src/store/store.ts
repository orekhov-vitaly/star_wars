import { configureStore } from "@reduxjs/toolkit";
import heroReducer from "./redux/heroSlice";

export const store = configureStore({
    reducer: {
        heroesManager: heroReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
