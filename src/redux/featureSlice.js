import { createSlice } from "@reduxjs/toolkit";

const featureSlice = createSlice({
  name: "feature",
  initialState: {
    selectedFeature: null,
  },
  reducers: {
    selectFeature: (state, action) => {
      state.selectedFeature = action.payload; 
    },
    clearFeature: (state) => {
      state.selectedFeature = null;
    },
  },
});

export const { selectFeature, clearFeature } = featureSlice.actions;
export default featureSlice.reducer;
