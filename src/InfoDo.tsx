import { useAppDispatch, useAppSelector } from "./hooks/hooks";
import { deleteTask } from "./api/tasks";
import { setNewUp } from "./redux/slices/tasksSlice";
const InfoDo: React.FC = () => {
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const dispatch = useAppDispatch();

  const clearDone = () => {
    tasks.filter((item) => {
      if (item.completed) {
        dispatch(deleteTask(item.id));
        return true;
      }
    });
  };

  return (
    <div className="notDone">
      <p>Осталось дел {tasks.filter((item) => !item.completed).length}</p>
      <button onClick={() => clearDone()}>Очистить выполненные</button>
      <button
        onClick={() => {
          dispatch(setNewUp(true));
        }}
      >
        Новые сверху
      </button>
      <button
        onClick={() => {
          dispatch(setNewUp(false));
        }}
      >
        Новые снизу
      </button>
    </div>
  );
};
export default InfoDo;
