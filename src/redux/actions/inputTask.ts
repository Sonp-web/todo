export const input = (text: string) => {
  return {
    type: "CHANGE_TASK",
    payload: text,
  }as const;
};
export const clear = () => {
  return {
    type: "CLEAR_TASK",
  }as const;
};
export const edit = (text: string) => {
  return {
    type: "EDIT_TASK",
    payload: text,
  }as const;
};

export type ActionsInputType =
  | ReturnType<typeof input>
  | ReturnType<typeof clear>
  | ReturnType<typeof edit>;
