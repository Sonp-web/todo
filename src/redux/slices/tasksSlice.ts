import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  getTasks,
  deleteTask,
  completedTask,
  postTask,
  patchTask,
} from "../../api/tasks";
export type TasksType = {
  tasks: TaskType[];
  loadingAdd: boolean;
  loadingCompleted: boolean;
  loadingPost: boolean;
  loadingPatch: number;
  newUp: boolean;
};
export type TaskType = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: number;
};
const initialState: TasksType = {
  tasks: [],
  loadingAdd: false,
  loadingCompleted: false,
  loadingPost: false,
  loadingPatch: -1,
  newUp: false,
};
const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setNewUp(state, action: PayloadAction<boolean>) {
      state.newUp = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
        state.loadingAdd = false;
      })
      .addCase(getTasks.pending, (state) => {
        state.loadingAdd = true;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((item) => item.id != action.payload);
      })
      .addCase(completedTask.fulfilled, (state, action) => {
        let temp = state.tasks.find((item) => item.id == action.payload.id);
        if (temp != undefined) temp.completed = !temp.completed;

        state.loadingCompleted = false;
      })
      .addCase(completedTask.pending, (state) => {
        state.loadingCompleted = true;
      })
      .addCase(postTask.pending, (state) => {
        state.loadingPost = true;
      })
      .addCase(postTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
        state.loadingPost = false;
      })
      .addCase(patchTask.fulfilled, (state, action) => {
        let temp = state.tasks.find((item) => item.id == action.payload.id);
        if (temp != undefined) temp.title = action.payload.title;
        state.loadingPatch = -1;
      })
      .addCase(patchTask.rejected, (state, action) => {
        console.log(action);
      })
      .addCase(patchTask.pending, (state, action) => {
        state.loadingPatch = action.meta.arg.id;
      });
  },
});
export default tasksSlice.reducer;
export const { setNewUp } = tasksSlice.actions;
