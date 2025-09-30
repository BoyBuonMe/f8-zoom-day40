import { useNavigate } from "react-router";
import styles from "./TaskForm.module.scss";

export default function TaskForm({inputRef, handleCreate, editText, handleEdit}) {
  const navigate = useNavigate();

  return (
    <div className={styles.content}>
      <input ref={inputRef} type="text" />
      <div className={styles.action}>
        <button
          onClick={() => {
            navigate("/task");
          }}
        >
          Cancel
        </button>
        <button onClick={editText ? handleEdit : handleCreate}>{editText ? editText : "Create"}</button>
      </div>
    </div>
  );
}
