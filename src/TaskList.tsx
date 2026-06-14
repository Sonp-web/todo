import Task from "./Task";
import { useAppSelector } from "./hooks/hooks";
import { TaskType } from "./redux/slices/tasksSlice";
type TaskListProp = {
  filter: string;
};
const TaskList: React.FC<TaskListProp> = ({ filter }) => {
  let tasks = useAppSelector((state) => state.tasks.tasks);
  const loadingAdd = useAppSelector((state) => state.tasks.loadingAdd);
  const newUp = useAppSelector((state) => state.tasks.newUp);

  const temp = [...tasks].sort((a, b) => (newUp ? b.id - a.id : a.id - b.id));

  //улучшенный фильтр:
  tasks = temp;
  const filterMap = {
    active: (task: TaskType) => !task.completed,
    done: (task: TaskType) => task.completed,
    all: () => true,
  };
  const filterFn = filterMap[filter as keyof typeof filterMap] || filterMap.all;
  const filteredTasks = tasks.filter(filterFn);
  //
  // let filteredTasks = [];
  // switch (filter) {
  //   case "active":
  //     filteredTasks = tasks.filter((task) => !task.isCompleted);
  //     break;
  //   case "done":
  //     filteredTasks = tasks.filter((task) => task.isCompleted);
  //     break;
  //   default:
  //     filteredTasks = tasks;
  // }

  return (
    <>
      {loadingAdd && <div className="spinner"></div>}
      {filteredTasks.map((item) => (
        <Task key={item.id} task={item} />
      ))}
    </>
  );
};
export default TaskList;
