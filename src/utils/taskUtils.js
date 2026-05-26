export const STATUSES = ["TODO", "IN_PROGRESS", "DONE"];

export const STATUS_LABELS = {
  TODO: "To do",
  IN_PROGRESS: "In progress",
  DONE: "Done"
};

export function formatStatus(status) {
  return STATUS_LABELS[status] || status;
}

export function formatDate(value) {
  if (!value) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export function getTaskSummary(tasks) {
  return STATUSES.reduce((summary, status) => {
    summary[status] = tasks.filter((task) => task.status === status).length;
    return summary;
  }, {});
}
