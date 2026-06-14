import { createSlice } from "@reduxjs/toolkit";
import { fetchRegister } from "../../api/register";
export type RegType = {
  loadingRegister: boolean;
};
const initialState: RegType = {
  loadingRegister: false,
};
const registrationSlice = createSlice({
  name: "reg",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRegister.pending, (state) => {
        state.loadingRegister = true;
      })
      .addCase(fetchRegister.fulfilled, (state) => {
        state.loadingRegister = false;
      });
  },
});

export default registrationSlice.reducer;
