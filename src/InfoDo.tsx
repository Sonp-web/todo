import { clearDone, newUp, newDown } from "./redux/actions/text";
import withLogger, { HOCPropsType } from "./withLogger";
import { useAppSelector } from "./hooks/hooks";

const InfoDo: React.FC<HOCPropsType> = ({ dispatch }) => {
  const tasks = useAppSelector((state) => state.text.tasks);
  return (
    <div className="notDone">
      <p>Осталось дел {tasks.filter((item) => !item.isDone).length}</p>
      <button onClick={() => dispatch(clearDone())}>
        Очистить выполненные
      </button>
      <button
        onClick={() => {
          dispatch(newUp());
        }}
      >
        Новые сверху
      </button>
      <button
        onClick={() => {
          dispatch(newDown());
        }}
      >
        Новые снизу
      </button>
    </div>
  );
};
const InfoDoWithLog = withLogger(InfoDo);
export default InfoDoWithLog;
