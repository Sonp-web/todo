import { createAppAsyncThunk } from "../hooks/hooks";
import { instance } from "./instance";
import { TasksType, type TaskType } from "../redux/slices/tasksSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosResponse } from "axios";
import { LoginType } from "../redux/slices/authSlice";
import { RegType } from "../redux/slices/registrationSlice";

export const getTasks = createAppAsyncThunk<TaskType[], undefined>(
  "/getTasks",
  async (_, { rejectWithValue, getState }) => {
    const state = getState() as { auth: { token: string } };
    type RequestType = {
      data: TaskType[];
      meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    };
    try {
      const { data } = await instance.get<RequestType>("/todos", {
        headers: {
          Authorization: `Bearer ${state.auth.token}`,
        },
      });

      return data.data;
    } catch (e) {
      const error = e as Error;
      return rejectWithValue(error.message);
    }
  },
);
export const deleteTask = createAppAsyncThunk<number, number>(
  "/deleteTask",
  async (id: number, { getState, rejectWithValue }) => {
    const state = getState() as { auth: { token: string } };

    try {
      await instance.delete(`/todos/${id}`, {
        headers: {
          Authorization: `Bearer ${state.auth.token}`,
        },
      });
      return id;
    } catch (e) {
      const error = e as Error;
      return rejectWithValue(error.message);
    }
  },
);
export const completedTask = createAppAsyncThunk<TaskType, number>(
  "/completedTask",
  async (id: number, { getState, rejectWithValue }) => {
    const state = getState() as { auth: { token: string } };

    try {
      const { data } = await instance.patch<TaskType, AxiosResponse<TaskType>>(
        `/todos/${id}/toggle`,
        {},
        {
          headers: {
            Authorization: `Bearer ${state.auth.token}`,
          },
        },
      );

      return data;
    } catch (e) {
      const error = e as Error;
      return rejectWithValue(error.message);
    }
  },
);
type PostTaskType = {
  title: string;
};
export const postTask = createAppAsyncThunk<TaskType, PostTaskType>(
  "/postTask",
  async (task: PostTaskType, { rejectWithValue, getState }) => {
    const state = getState() as { auth: { token: string } };
    try {
      const { data } = await instance.post<
        TaskType,
        AxiosResponse<TaskType>,
        PostTaskType & { description: string }
      >(
        "/todos",
        { ...task, description: "Пройти курс и сделать проект" },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${state.auth.token}`,
          },
        },
      );

      return data;
    } catch (e) {
      const error = e as Error;
      return rejectWithValue(error.message);
    }
  },
);
export const patchTask = createAppAsyncThunk<
  TaskType,
  { text: string; id: number }
>(
  "/patchTask",
  async (
    { text, id }: { text: string; id: number },
    { getState, rejectWithValue },
  ) => {
    const state = getState() as {
      auth: LoginType;
      reg: RegType;
      tasks: TasksType;
    };
    const tasks = state.tasks.tasks;

    const currentTask = tasks.find((item) => item.id == id);
    if (!currentTask) {
      return rejectWithValue(`Task with id ${id} not found`);
    }
    try {
      const { data } = await instance.patch<
        TaskType,
        AxiosResponse<TaskType>,
        PostTaskType & { description: string; completed: boolean }
      >(
        `/todos/${id}`,
        {
          title: text,
          description: currentTask.description,
          completed: currentTask.completed,
        },
        {
          headers: {
            Authorization: `Bearer ${state.auth.token}`,
          },
        },
      );

      return data;
    } catch (e) {
      const error = e as Error;
      return rejectWithValue(error.message);
    }
  },
);
