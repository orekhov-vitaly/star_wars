import {
    createAsyncThunk,
    createSlice,
    type PayloadAction,
} from "@reduxjs/toolkit";
import type { IHero, IHeroInfo } from "../types";
import { heroes } from "../../constants";

interface IState {
    mainHeroId: number;
    mainHeroInfo: IHeroInfo;
}

const initialState: IState = {
    mainHeroId: heroes[0].id,
    mainHeroInfo: {
        height: null,
        mass: null,
        hair_color: null,
        skin_color: null,
        eye_color: null,
        birth_year: null,
        gender: null,
    },
};

export const fetchHeroInfo = createAsyncThunk(
    "fetchHeroInfo",
    async (name: string, { rejectWithValue }) => {
        try {
            const res = await fetch(`https://swapi.info/api/people`);

            if (!res.ok) {
                throw new Error("Ошибка запроса");
            }

            const data = await res.json();

            const hero = data.find((e: { name: string }) => e.name === name);

            if (hero) {
                return {
                    height: hero.height,
                    mass: hero["mass"],
                    hair_color: hero["hair_color"],
                    skin_color: hero["skin_color"],
                    eye_color: hero["eye_color"],
                    birth_year: hero["birth_year"],
                    gender: hero["gender"],
                };
            } else {
                return {
                    height: "???",
                    mass: "???",
                    hair_color: "???",
                    skin_color: "???",
                    eye_color: "???",
                    birth_year: "???",
                    gender: "???",
                };
            }
        } catch (e: any) {
            return rejectWithValue(e.message);
        }
    },
);

const heroSlice = createSlice({
    name: "hero",
    initialState,
    reducers: {
        changeHero(state, action: PayloadAction<IHero>) {
            state.mainHeroId = action.payload.id;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchHeroInfo.pending, (state) => {})
            .addCase(fetchHeroInfo.fulfilled, (state, action) => {
                state.mainHeroInfo = action.payload;
            })
            .addCase(fetchHeroInfo.rejected, (state, action) => {});
    },
});

export const { changeHero } = heroSlice.actions;
export default heroSlice.reducer;
