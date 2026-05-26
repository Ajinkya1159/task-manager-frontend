import StatusBadge from "./StatusBadge.jsx";
import { formatDate } from "../utils/taskUtils.js";

export default function TaskCard({ task, navigation }) {
  return (
    <article className="task-card">
      <button className="task-card-title" type="button" onClick={() => navigation.goDetail(task.id)}>
        {task.title}
      </button>
      <p>{task.description || "No description added."}</p>
      <div className="task-card-footer">
        <StatusBadge status={task.status} />
        <span>{formatDate(task.updatedAt)}</span>
      </div>
    </article>
  );
}
