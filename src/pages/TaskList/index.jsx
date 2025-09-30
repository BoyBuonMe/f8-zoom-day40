import { useEffect } from "react";
import { useDispatch, useSelector } from "../../libs/react-redux";
import styles from "./TaskList.module.scss";
import TaskItem from "../../components/TaskItem";
import { Link, useNavigate } from "react-router";

function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const loading = useSelector((state) => state.loading);
  const error = useSelector((state) => state.error);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch({
      type: "TRUE_LOADING",
    });

    fetch("http://localhost:3003/tasks")
      .then((res) => res.json())
      .then((tasks) => {
        dispatch({
          type: "SET_TASKS",
          payload: tasks,
        });
        dispatch({
          type: "FALSE_LOADING",
        });
      })
      .catch(() => {
        throw new Error("Fail to get data", error);
      })
    //   .finally(() => {
    //     dispatch({
    //       type: "FALSE_LOADING",
    //     });
    //   });
  }, []);

  if(loading) return <div>Loading...</div>

  return <div className={styles.taskListContent}>
      <h3>Task List</h3>
      <ul className={styles.taskList}>
        {tasks ? (
            tasks.map((task) => (
                <TaskItem onClick={() => navigate(`${task.id}/edit`)} key={task.id} task={task} />
              ))
            ) : <p>Chưa có Task</p>}
      </ul>
      <Link to={"/new-task"}>Create Task</Link>
    </div>
}

export default TaskList;
