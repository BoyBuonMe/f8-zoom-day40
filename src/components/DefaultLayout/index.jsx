import { Outlet } from "react-router";
import Header from "./Header";
import styles from "./DefaultLayout.module.scss";

export default function DefaultLayout() {
  return (
    <>
      <Header />
      <div className={styles.content}>
        <Outlet />
      </div>
    </>
  );
}
