import {configureStore} from "@reduxjs/toolkit";
import balance from "../features/accaunt/balanceSlice.ts";
import quote from "../features/quote/quoteSlice.ts";

//----------1---------------------

// Создаём store
export const store = configureStore({
    reducer: {
        balance, quote
    },
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

//createStore() — функция, которая создаёт наше хранилище
// accountReducer — функция, которая говорит, как изменять состояние.
// initialState — начальное состояние (в твоём случае: {balance: 0}).