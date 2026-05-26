import { useMemo } from "react";
import EmptyState from "../components/EmptyState.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import useTasks from "../hooks/useTasks.js";
import { STATUSES, formatDate, formatStatus, getTaskSummary } from "../utils/taskUtils.js";

export default function HomePage({ navigation, refreshKey }) {
  const options = useMemo(() => ({ page: 0, size: 50, sortBy: "createdAt", direction: "desc" }), []);
  const { tasks, pageInfo, loading, error } = useTasks(options, refreshKey);
  const summary = getTaskSummary(tasks);
  const recentTasks = tasks.slice(0, 5);

  return (
    <section>
      <PageHeader
        eyebrow="Dashboard"
        title="TaskFlow"
        actions={<button className="primary-button" type="button" onClick={navigation.goCreate}>New task</button>}
      />

      {error && <div className="alert error">{error}</div>}

      <div className="metrics-grid">
        <article className="metric-tile">
          <span>Total</span>
          <strong>{pageInfo?.totalElements ?? tasks.length}</strong>
        </article>
        {STATUSES.map((status) => (
          <article className="metric-tile" key={status}>
            <span>{formatStatus(status)}</span>
            <strong>{summary[status] || 0}</strong>
          </article>
        ))}
      </div>

      <section className="content-panel">
        <div className="panel-header">
          <h2>Recent tasks</h2>
          <button type="button" className="text-button" onClick={navigation.goTasks}>View all</button>
        </div>

        {loading && <div className="loading-row">Loading tasks</div>}
        {!loading && recentTasks.length === 0 && (
          <EmptyState title="No tasks yet" actionLabel="Create task" onAction={navigation.goCreate} />
        )}

        <div className="recent-list">
          {recentTasks.map((task) => (
            <button key={task.id} type="button" className="recent-item" onClick={() => navigation.goDetail(task.id)}>
              <span>
                <strong>{task.title}</strong>
                <small>{formatDate(task.updatedAt)}</small>
              </span>
              <StatusBadge status={task.status} />
            </button>
          ))}
        </div>
      </section>
    </section>
  );
}
