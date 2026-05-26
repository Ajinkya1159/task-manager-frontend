import { useMemo } from "react";
import EmptyState from "../components/EmptyState.jsx";
import PageHeader from "../components/PageHeader.jsx";
import TaskCard from "../components/TaskCard.jsx";
import useTasks from "../hooks/useTasks.js";
import { STATUSES, formatStatus } from "../utils/taskUtils.js";

export default function BoardPage({ navigation, refreshKey }) {
  const options = useMemo(() => ({ page: 0, size: 100, sortBy: "createdAt", direction: "desc" }), []);
  const { tasks, loading, error } = useTasks(options, refreshKey);

  return (
    <section>
      <PageHeader
        eyebrow="Board"
        title="Work board"
        actions={<button type="button" className="primary-button" onClick={navigation.goCreate}>New task</button>}
      />

      {error && <div className="alert error">{error}</div>}
      {loading && <div className="loading-row">Loading board</div>}

      {!loading && tasks.length === 0 && (
        <EmptyState title="No tasks on the board" actionLabel="Create task" onAction={navigation.goCreate} />
      )}

      <div className="board-grid">
        {STATUSES.map((status) => {
          const columnTasks = tasks.filter((task) => task.status === status);
          return (
            <section className="board-column" key={status}>
              <div className="column-header">
                <h2>{formatStatus(status)}</h2>
                <span>{columnTasks.length}</span>
              </div>
              <div className="column-list">
                {columnTasks.map((task) => (
                  <TaskCard key={task.id} task={task} navigation={navigation} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
