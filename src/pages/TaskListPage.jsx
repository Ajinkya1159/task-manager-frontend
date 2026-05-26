import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import Pagination from "../components/Pagination.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import useTasks from "../hooks/useTasks.js";
import { formatDate } from "../utils/taskUtils.js";

export default function TaskListPage({ navigation, refreshKey }) {
  const [page, setPage] = useState(0);
  const [sortBy, setSortBy] = useState("createdAt");
  const [direction, setDirection] = useState("desc");

  const options = useMemo(() => ({
    page,
    size: 10,
    sortBy,
    direction
  }), [page, sortBy, direction]);

  const { tasks, pageInfo, loading, error } = useTasks(options, refreshKey);

  function updateSort(event) {
    setSortBy(event.target.value);
    setPage(0);
  }

  function updateDirection(event) {
    setDirection(event.target.value);
    setPage(0);
  }

  return (
    <section>
      <PageHeader
        eyebrow="Tasks"
        title="All tasks"
        actions={<button type="button" className="primary-button" onClick={navigation.goCreate}>New task</button>}
      />

      <div className="toolbar">
        <label>
          <span>Sort by</span>
          <select value={sortBy} onChange={updateSort}>
            <option value="createdAt">Created date</option>
            <option value="updatedAt">Updated date</option>
            <option value="title">Title</option>
            <option value="status">Status</option>
            <option value="id">ID</option>
          </select>
        </label>
        <label>
          <span>Direction</span>
          <select value={direction} onChange={updateDirection}>
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </label>
      </div>

      {error && <div className="alert error">{error}</div>}
      {loading && <div className="loading-row">Loading tasks</div>}

      {!loading && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Created</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <button type="button" className="table-link" onClick={() => navigation.goDetail(task.id)}>
                      {task.title}
                    </button>
                  </td>
                  <td><StatusBadge status={task.status} /></td>
                  <td>{formatDate(task.createdAt)}</td>
                  <td>{formatDate(task.updatedAt)}</td>
                  <td>
                    <button type="button" className="secondary-button small" onClick={() => navigation.goEdit(task.id)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination pageInfo={pageInfo} onPageChange={setPage} />
    </section>
  );
}
