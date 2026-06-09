import TaskWithLog from "./Task";
import type { PropsType } from "./AppRoutes";
import { useAppSelector } from "./hooks/hooks";
const TaskList: React.FC<PropsType> = ({ filter }) => {
  const tasks = useAppSelector((state) => state.text.tasks);

  const filteredTasks = tasks.filter((item) => {
    switch (filter) {
      case "active":
        return item.isDone === false;
      case "done":
        return item.isDone === true;
      default:
        return item;
    }
  });
  return (
    <>
      {filteredTasks.map((item) => (
        <TaskWithLog key={item.id} task={item} />
      ))}
    </>
  );
};
export default TaskList;
