import { useDispatch } from "react-redux";
import { ComponentType } from "react";

export type CustomDispatch = (action: any) => any;

export type HOCPropsType = {
  dispatch: CustomDispatch;
};

const withLogger = <P extends object>(
  WrapperComponent: ComponentType<P & { dispatch: CustomDispatch }>,
): React.FC<P> => {
  return (props: P) => {
    const dispatch = useDispatch();

    const customDispatch: CustomDispatch = (action: any) => {
      console.log(action.type);
      return dispatch(action);
    };

    return (
      <WrapperComponent
        {...(props as P)}
        dispatch={customDispatch}
      ></WrapperComponent>
    );
  };
};
export default withLogger;
