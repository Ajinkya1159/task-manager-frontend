import { useEffect, useState } from "react";
import { deleteTask, getTask, updateTask } from "../api/taskApi.js";
import PageHeader from "../components/PageHeader.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { STATUSES, formatDate, formatStatus } from "../utils/taskUtils.js";

export default function TaskDetailPage({ taskId, navigation }) {
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  async function changeStatus(event) {
    const status = event.target.value;
    setSaving(true);
    setError("");

    try {
      const response = await updateTask(task.id, {
        title: task.title,
        description: task.description,
        status
      });
      setTask(response.data);
      navigation.refresh();
    } catch (exception) {
      setError(exception.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm("Delete this task?");
    if (!confirmed) {
      return;
    }

    await deleteTask(task.id);
    navigation.refresh();
    navigation.goBoard();
  }

  return (
    <section>
      <PageHeader
        eyebrow="Task detail"
        title={task?.title || "Task"}
        actions={task && (
          <>
            <button type="button" className="secondary-button" onClick={() => navigation.goEdit(task.id)}>Edit</button>
            <button type="button" className="danger-button" onClick={handleDelete}>Delete</button>
          </>
        )}
      />

      {error && <div className="alert error">{error}</div>}
      {loading && <div className="loading-row">Loading task</div>}

      {task && (
        <article className="detail-panel">
          <div className="detail-topline">
            <StatusBadge status={task.status} />
            <label className="status-select">
              <span>Status</span>
              <select value={task.status} onChange={changeStatus} disabled={saving}>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>{formatStatus(status)}</option>
                ))}
              </select>
            </label>
          </div>

          <section className="detail-section">
            <h2>Description</h2>
            <p>{task.description || "No description added."}</p>
          </section>

          <dl className="detail-meta">
            <div>
              <dt>Created</dt>
              <dd>{formatDate(task.createdAt)}</dd>
            </div>
            <div>
              <dt>Updated</dt>
              <dd>{formatDate(task.updatedAt)}</dd>
            </div>
            <div>
              <dt>Task ID</dt>
              <dd>{task.id}</dd>
            </div>
          </dl>
        </article>
      )}
    </section>
  );
}
