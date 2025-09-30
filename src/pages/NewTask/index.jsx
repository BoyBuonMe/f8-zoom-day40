import { useRef } from "react";
import TaskForm from "../../components/TaskForm";
import styles from "./NewTask.module.scss";
import { useDispatch } from "../../libs/react-redux";
import { useNavigate } from "react-router";

export default function NewTask() {
    const inputRef = useRef();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const handleCreate = async () => {
        if (inputRef.current.value === "") {
          alert("Vui lòng nhập thông tin task");
        }
    
        try {
            const data = await fetch("http://localhost:3003/tasks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(inputRef.current.value)
            })
            
            const newTask = data.json();

            dispatch({
                type: "ADD_TASK",
                payload: newTask
            })
            navigate("/task");
        } catch (error) {
            throw new Error("Fail", error);
        }
    };
  return <div className={styles.container}>
    <h2>Create Task</h2>
    <TaskForm inputRef={inputRef} handleCreate={handleCreate} />
  </div>
}
