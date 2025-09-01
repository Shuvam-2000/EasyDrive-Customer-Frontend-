import { createSlice } from "@reduxjs/toolkit";

const customerSlice = createSlice({
    name: "customer",
    initialState: {
        customer: null,
        customerBookings: [],
    },
    reducers: {
        setCustomer: (state, action) => {
            state.customer = action.payload;
        },
        logout: (state) => {
            state.customer = null;
            state.customerBookings = []
        },
        setCustomerBookings: (state, action) => {
            state.customerBookings = action.payload
        }
    }
})

export const { setCustomer, logout, setCustomerBookings } = customerSlice.actions;
export default customerSlice.reducer;