import { BrowserRouter, HashRouter, Route, Routes } from "react-router";
import DefaultLayout from "../DefaultLayout";
import TaskList from "../../pages/TaskList";
import NewTask from "../../pages/NewTask";
import EditTask from "../../pages/EditTask";

export default function AppRoutes() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="task" element={<TaskList />}></Route>
          <Route path="new-task" element={<NewTask />}></Route>
          <Route path="task/:id/edit" element={<EditTask />}></Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}
