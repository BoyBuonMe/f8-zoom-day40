import { Link, Outlet } from "react-router";
import styles from "./Header.module.scss";

export default function Header() {
    return <header>
        <div className={styles.wrapper}>
            <Link to={"/task"}>Task</Link>
            <a href="./redux.html">Redux</a>
        </div>
    </header>
}