import { createAsyncThunk } from "@reduxjs/toolkit";
import { instance } from "./instance";
import { ResultLoginType } from "./login";
import { AxiosResponse } from "axios";
export type RegisterType = {
  email: string;
  password: string;
  name: string;
};
export const fetchRegister = createAsyncThunk<undefined, RegisterType>(
  "/registration",
  async (user) => {
    await instance.post<
      ResultLoginType,
      AxiosResponse<RegisterType>,
      RegisterType
    >("/auth/register", user);
  },
);
