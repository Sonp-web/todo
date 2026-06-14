import { useState, useEffect, useRef } from "react";
import { deleteTask, completedTask, patchTask } from "./api/tasks";
import { useAppDispatch, useAppSelector } from "./hooks/hooks";
import { TaskType } from "./redux/slices/tasksSlice";
import { KeyboardEventHandler } from "react";
export type PropTaskType = {
  task: TaskType;
};
const Task: React.FC<PropTaskType> = ({ task }) => {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const focusInput = useRef<HTMLInputElement | null>(null);

  const [editText, setEditText] = useState<string>(task.title);

  const dispatch = useAppDispatch();
  const loadingCompleted = useAppSelector(
    (state) => state.tasks.loadingCompleted,
  );

  const loadingPatch = useAppSelector((state) => state.tasks.loadingPatch);

  const save = async () => {
    if (editText.length != 0) {
      dispatch(patchTask({ text: editText, id: task.id }));
      //  await editTask(task.id, editText);
      setIsEdit(false);
    }
  };
  const back = () => {
    setEditText(task.title);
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
      focusInput.current.focus();
    }
  }, [isEdit]);
  return (
    <div className="task">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => dispatch(completedTask(task.id))}
      />
      {isEdit ? (
        <input
          type="text"
          value={editText}
          ref={focusInput}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      ) : loadingPatch == task.id ? (
        <div className="spinner"></div>
      ) : (
        <p style={task.completed ? { textDecoration: "line-through" } : {}}>
          {task.title}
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
          <button onClick={save} disabled={loadingCompleted}>
            Сохранить
          </button>
          <button onClick={back} disabled={loadingCompleted}>
            Отмена
          </button>
        </>
      )}

      <button
        onClick={() => {
          dispatch(deleteTask(task.id));
        }}
      >
        X
      </button>
    </div>
  );
};
export default Task;
