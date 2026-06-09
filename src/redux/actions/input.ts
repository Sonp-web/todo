export const input = (text: string) => {
  return {
    type: "CHANGE",
    payload: text,
  } as const;
};
export const clear = () => {
  return {
    type: "CLEAR",
  } as const;
};
export type ActionsType = ReturnType<typeof input> | ReturnType<typeof clear>;
