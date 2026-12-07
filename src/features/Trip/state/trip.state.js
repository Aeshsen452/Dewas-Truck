import { createSlice } from "@reduxjs/toolkit";


const TripSlice = createSlice({
    name: "Trip",
    initialState: {
        calender: []
    },
    reducers: {
        SelectingCalender: (state, actions) => {
            state.calender = actions.payload
        }
    }
})

export const { SelectingCalender } = TripSlice.actions;


export default TripSlice.reducer;