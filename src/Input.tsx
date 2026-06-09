import { useState, useRef, useEffect } from "react";
import { useAppSelector } from "./hooks/hooks";
import { adding } from "./redux/actions/text";
import { input, clear } from "./redux/actions/input";
import withLogger from "./withLogger";
import { HOCPropsType } from "./withLogger";
import { KeyboardEventHandler } from "react";

const Input: React.FC<HOCPropsType> = ({ dispatch }) => {
  const inputRedux = useAppSelector((state) => state.input.input);

  const [isNull, setIsNull] = useState<boolean>(false);
  const mainInput = useRef<HTMLInputElement | null>(null);
  const add = () => {
    if (inputRedux.trim().length == 0) {
      setIsNull(true);
    } else {
      dispatch(adding(inputRedux));
      dispatch(clear());
      setIsNull(false);
    }
  };
  const handleClick: KeyboardEventHandler<HTMLInputElement> = (e) => {
    switch (e.key) {
      case "Enter":
        if (inputRedux.trim().length == 0) {
          setIsNull(true);
        } else {
          dispatch(adding(inputRedux));
          dispatch(clear());
          setIsNull(false);
        }
        break;
      case "Escape":
        mainInput.current?.blur();
        break;
    }
  };
  useEffect(() => {
    if (mainInput.current) {
      mainInput.current.focus();
    }
  });

  return (
    <div className="input">
      <div>
        <input
          type="text"
          value={inputRedux}
          ref={mainInput}
          placeholder="Введите текст задачи..."
          onChange={(e) => {
            dispatch(input(e.target.value));
          }}
          onKeyDown={handleClick}
        />
        {isNull && <p>Нельзя добавить пустую строку</p>}
      </div>
      <button onClick={add}>Добавить</button>
    </div>
  );
};
const InputWithLog = withLogger(Input);
export default InputWithLog;
