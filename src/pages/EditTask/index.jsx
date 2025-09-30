import { data, useNavigate, useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import TaskForm from "../../components/TaskForm";
import { useDispatch } from "../../libs/react-redux";

export default function EditTask() {
  const [task, setTask] = useState();
  const params = useParams();
  const inputRef = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const editText = "Edit";

  useEffect(() => {
    if (!params) return;

    fetch(`http://localhost:3003/tasks/${params.id}`)
        .then((res) => {
            if(res.status === 404) {
                navigate("/task");
                return;
            }
        })
        .then((data) => setTask(data))
        .catch((error) => console.error("Fail to get data", error))

    // (async () => {
    //   try {
    //     const data = await fetch(`http://localhost:3003/tasks/${params.id}`);

    //     if (data.status === 404) {
    //       navigate("/task");
    //       return;
    //     }

    //     const newTask = data.json();
    //     console.log(newTask);
        

    //     setTask(newTask);
    //   } catch (error) {
    //     console.error("Fail to get data", error);
    //   }
    // })();
  }, [params, navigate]);

  const handleEdit = async () => {
    if (inputRef.current.value === "") {
      alert("Vui lòng nhập thông tin");
      return;
    }

    try {
      await fetch(`http://localhost:3003/tasks/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputRef.current.value),
      });
      dispatch({
        type: "UPDATE_TASK",
        payload: {
          id: params,
          title: inputRef.current.value,
        },
      });
      navigate("/task");
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div>
      <h2>Edit Task</h2>
      <TaskForm
        editText={editText}
        inputRef={inputRef}
        handleEdit={handleEdit}
      />
    </div>
  );
}
