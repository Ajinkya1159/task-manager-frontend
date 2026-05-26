import { createTask } from "../api/taskApi.js";
import PageHeader from "../components/PageHeader.jsx";
import TaskForm from "../components/TaskForm.jsx";

export default function CreateTaskPage({ navigation }) {
  async function handleSubmit(payload) {
    await createTask({
      title: payload.title,
      description: payload.description
    });
    navigation.refresh();
    navigation.goBoard();
  }

  return (
    <section>
      <PageHeader eyebrow="Create" title="New task" />
      <section className="form-panel">
        <TaskForm submitLabel="Create task" onSubmit={handleSubmit} onCancel={navigation.goBoard} />
      </section>
    </section>
  );
}
