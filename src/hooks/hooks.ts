import {
  type TypedUseSelectorHook,
  useSelector,
  useDispatch,
} from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch: () => AppDispatch = useDispatch;

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
  rejectValue: string | null;
}>();
