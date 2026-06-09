import { ActionsType } from "../actions/input";

export type InputType = {
  input: string;
};
const initialState: InputType = {
  input: "",
};
const inputReducer = (
  state: InputType = initialState,
  action: ActionsType,
): InputType => {
  switch (action.type) {
    case "CHANGE":
      return { ...state, input: action.payload };
    case "CLEAR":
      return { ...state, input: "" };
    default:
      return state;
  }
};
export default inputReducer;
