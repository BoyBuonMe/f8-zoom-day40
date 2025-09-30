import styles from "./TaskItem.module.scss";

export default function TaskItem({task, onEdit, onClick, onDelete, isDeleting}) {
    // const handleEdit = () => {
    //     onEdit(task.id)
    // }

    return <div className={styles.items}>
        <li>{task.id}. {task.title}</li>
        <div className={styles.action}>
            <button onClick={onClick}>Edit</button>
            <button>Delete</button>
        </div>
    </div>
}