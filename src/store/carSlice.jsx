import { createSlice } from "@reduxjs/toolkit";

const carSlice = createSlice({
    name: "car",
    initialState: {
        cars: [],
        singlecar: null
    },
    reducers: {
        setCars: (state, action) => {
            state.cars = action.payload;
        },
        setSingleCar: (state, action) => {
            state.singlecar = action.payload
        }
    }
})

export const { setCars, setSingleCar } = carSlice.actions;
export default carSlice.reducer;