import Task from "./Task";
import type { PropsType } from "./AppRoutes";

const TaskList: React.FC<PropsType> = ({
  tasks,
  deleteTask,
  editTask,
  doneTask,
}) => {
  return (
    <>
      {tasks.map((item) => (
        <Task
          key={item.id}
          task={item}
          deleteTask={deleteTask}
          editTask={editTask}
          doneTask={doneTask}
        />
      ))}
    </>
  );
};
export default TaskList;
