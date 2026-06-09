export const adding = (text: string) => {
  return {
    type: "ADD",
    payload: text,
  } as const;
};

export const saving = (id: string, text: string) => {
  return {
    type: "SAVE",
    payload: {
      id: id,
      text: text,
    },
  } as const;
};

export const click = (id: string) => {
  return {
    type: "CLICK",
    payload: id,
  } as const;
};
export const deleting = (id: string) => {
  return {
    type: "DELETE",
    payload: id,
  } as const;
};
export const clearDone = () => {
  return {
    type: "CLEAR_DONE",
  } as const;
};
export const newUp = () => {
  return {
    type: "NEW_UP",
  } as const;
};
export const newDown = () => {
  return {
    type: "NEW_DOWN",
  } as const;
};
export type ActionsTextType =
  | ReturnType<typeof adding>
  | ReturnType<typeof saving>
  | ReturnType<typeof click>
  | ReturnType<typeof deleting>
  | ReturnType<typeof clearDone>
  | ReturnType<typeof newUp>
  | ReturnType<typeof newDown>;
