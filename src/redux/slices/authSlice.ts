import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchLogin } from "../../api/login";

export type LoginType = {
  token: string;
  loadingLogin: boolean;
};

const initialState: LoginType = {
  token: "",
  loadingLogin: false,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setTokenF(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogin.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.loadingLogin = false;
      })
      .addCase(fetchLogin.pending, (state) => {
        state.loadingLogin = true;
      });
  },
});
export const selectToken = (state: { auth: typeof initialState }) =>
  state.auth.token;
export const { setTokenF } = authSlice.actions;
export default authSlice.reducer;
