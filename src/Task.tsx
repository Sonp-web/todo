import { useState, useEffect, useRef } from "react";
import type { KeyboardEventHandler } from "react";
import type { PropsType } from "./AppRoutes";
import type { TaskType } from "./App";

type TaskPropsType = Omit<PropsType, "tasks"> & {
  task: TaskType;
};

const Task: React.FC<TaskPropsType> = ({
  task,
  deleteTask,
  editTask,
  doneTask,
}) => {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const focusInput = useRef<HTMLInputElement>(null);
  const [editText, setEditText] = useState<string>(task.text);
  const save = () => {
    if (editText.length != 0) {
      editTask(task.id, editText);
      setIsEdit(false);
    }
  };
  const back = () => {
    setEditText(task.text);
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
        onChange={() => doneTask(task.id)}
      />
      {isEdit ? (
        <input
          type="text"
          value={editText}
          ref={focusInput}
          onChange={(e) => setEditText(e.target.value)}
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

      <button onClick={() => deleteTask(task.id)}>X</button>
    </div>
  );
};
export default Task;
