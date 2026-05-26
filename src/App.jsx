import { useMemo, useState } from "react";
import Layout from "./components/Layout.jsx";
import BoardPage from "./pages/BoardPage.jsx";
import CreateTaskPage from "./pages/CreateTaskPage.jsx";
import EditTaskPage from "./pages/EditTaskPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import TaskDetailPage from "./pages/TaskDetailPage.jsx";
import TaskListPage from "./pages/TaskListPage.jsx";

const routes = {
  home: "home",
  board: "board",
  tasks: "tasks",
  create: "create",
  detail: "detail",
  edit: "edit"
};

export default function App() {
  const [route, setRoute] = useState({ name: routes.home, taskId: null });
  const [refreshKey, setRefreshKey] = useState(0);

  const navigation = useMemo(() => ({
    goHome: () => setRoute({ name: routes.home, taskId: null }),
    goBoard: () => setRoute({ name: routes.board, taskId: null }),
    goTasks: () => setRoute({ name: routes.tasks, taskId: null }),
    goCreate: () => setRoute({ name: routes.create, taskId: null }),
    goDetail: (taskId) => setRoute({ name: routes.detail, taskId }),
    goEdit: (taskId) => setRoute({ name: routes.edit, taskId }),
    refresh: () => setRefreshKey((current) => current + 1)
  }), []);

  const page = {
    [routes.home]: <HomePage navigation={navigation} refreshKey={refreshKey} />,
    [routes.board]: <BoardPage navigation={navigation} refreshKey={refreshKey} />,
    [routes.tasks]: <TaskListPage navigation={navigation} refreshKey={refreshKey} />,
    [routes.create]: <CreateTaskPage navigation={navigation} />,
    [routes.detail]: <TaskDetailPage taskId={route.taskId} navigation={navigation} />,
    [routes.edit]: <EditTaskPage taskId={route.taskId} navigation={navigation} />
  }[route.name];

  return (
    <Layout activeRoute={route.name} navigation={navigation}>
      {page}
    </Layout>
  );
}
