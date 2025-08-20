import {createSlice} from "@reduxjs/toolkit";

const balanceSlice = createSlice({
    name: "balance",
    initialState:0,
    reducers: { //описываем и жкшен и рельюсер вместе
        deposit: (state, action) => state + action.payload,
        withdraw: (state, action) => state - action.payload < 0 ? state: state - action.payload,

    }
})

export const {deposit, withdraw} = balanceSlice.actions;
export default balanceSlice.reducer;