import { formatStatus } from "../utils/taskUtils.js";

export default function StatusBadge({ status }) {
  return <span className={`status-badge status-${status}`}>{formatStatus(status)}</span>;
}
