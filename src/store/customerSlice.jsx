import { createSlice } from "@reduxjs/toolkit";

const customerSlice = createSlice({
    name: "customer",
    initialState: {
        customer: null
    },
    reducers: {
        setCustomer: (state, action) => {
            state.customer = action.payload;
        },
        logout: (state) => {
            state.customer = null;
        },
    }
})

export const { setCustomer, logout } = customerSlice.actions;
export default customerSlice.reducer;