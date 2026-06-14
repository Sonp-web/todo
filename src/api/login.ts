import { AxiosResponse } from "axios";
import { instance } from "./instance";
import { createAsyncThunk } from "@reduxjs/toolkit";

export type LoginType = {
  email: string;
  password: string;
};
export type ResultLoginType = {
  access_token: string;
};
export const fetchLogin = createAsyncThunk<ResultLoginType, LoginType>(
  "/login",
  async (user) => {
    const { data } = await instance.post<
      ResultLoginType,
      AxiosResponse<ResultLoginType>,
      LoginType
    >("/auth/login", user);
    localStorage.setItem("token", data.access_token);
    return data;
  },
);
