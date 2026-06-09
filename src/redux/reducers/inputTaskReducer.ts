import { ActionsInputType } from "../actions/inputTask";
import { InputType } from "./inputReducer";

const initialState: InputType = {
  input: "",
};

const inputTaskReducer = (
  state: InputType = initialState,
  action: ActionsInputType,
): InputType => {
  switch (action.type) {
    case "CHANGE_TASK":
      return { ...state, input: action.payload };
    case "CLEAR_TASK":
      return { ...state, input: "" };
    case "EDIT_TASK":
      return { ...state, input: action.payload };
    default:
      return state;
  }
};
export default inputTaskReducer;
