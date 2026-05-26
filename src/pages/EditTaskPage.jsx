import { useEffect, useState } from "react";
import { getTask, updateTask } from "../api/taskApi.js";
import PageHeader from "../components/PageHeader.jsx";
import TaskForm from "../components/TaskForm.jsx";

export default function EditTaskPage({ taskId, navigation }) {
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTask() {
      try {
        const response = await getTask(taskId);
        if (active) {
          setTask(response.data);
        }
      } catch (exception) {
        if (active) {
          setError(exception.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTask();

    return () => {
      active = false;
    };
  }, [taskId]);

  async function handleSubmit(payload) {
    await updateTask(taskId, payload);
    navigation.refresh();
    navigation.goDetail(taskId);
  }

  return (
    <section>
      <PageHeader eyebrow="Edit" title="Edit task" />
      {error && <div className="alert error">{error}</div>}
      {loading && <div className="loading-row">Loading task</div>}
      {task && (
        <section className="form-panel">
          <TaskForm
            initialValues={task}
            submitLabel="Save changes"
            onSubmit={handleSubmit}
            onCancel={() => navigation.goDetail(taskId)}
          />
        </section>
      )}
    </section>
  );
}
