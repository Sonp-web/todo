import { useState, useEffect, useRef, KeyboardEventHandler } from "react";
import { useAppSelector } from "./hooks/hooks";
import { input, edit } from "./redux/actions/inputTask";
import { saving, click, deleting } from "./redux/actions/text";
import withLogger from "./withLogger";
import type { HOCPropsType } from "./withLogger";
import type { Task } from "./redux/reducers/textReducer";
type PropsType = HOCPropsType & { task: Task };

const Task: React.FC<PropsType> = ({ task, dispatch }) => {
  const inputTask = useAppSelector((state) => state.inputTask.input);

  const [isEdit, setIsEdit] = useState<boolean>(false);
  const focusInput = useRef<HTMLInputElement>(null);
  const save = () => {
    if (inputTask.length != 0) {
      setIsEdit(false);
      dispatch(saving(task.id, inputTask));
    }
  };
  const back = () => {
    setIsEdit(false);
  };
  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = (e) => {
    switch (e.key) {
      case "Enter":
        save();
        break;
      case "Escape":
        back();
        break;
    }
  };
  useEffect(() => {
    if (focusInput.current) {
      focusInput.current?.focus();
    }
  }, [isEdit]);
  return (
    <div className="task">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(click(task.id))}
      />
      {isEdit ? (
        <input
          type="text"
          value={inputTask}
          ref={focusInput}
          onChange={(e) => dispatch(input(e.target.value))}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <p style={task.isDone ? { textDecoration: "line-through" } : {}}>
          {task.text}
        </p>
      )}
      {!isEdit && (
        <button
          onClick={() => {
            dispatch(edit(task.text));
            setIsEdit((oldEdit) => !oldEdit);
          }}
        >
          edit
        </button>
      )}
      {isEdit && (
        <>
          <button onClick={save}>Сохранить</button>
          <button onClick={back}>Отмена</button>
        </>
      )}

      <button onClick={() => dispatch(deleting(task.id))}>X</button>
    </div>
  );
};
const TaskWithLog = withLogger(Task);
export default TaskWithLog;
