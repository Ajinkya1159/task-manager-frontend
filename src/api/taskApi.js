const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  const hasBody = response.status !== 204;
  const body = hasBody ? await response.json() : null;

  if (!response.ok) {
    const message = body?.message || "Something went wrong";
    throw new Error(message);
  }

  return body;
}

export async function getTasks({ page = 0, size = 20, sortBy = "createdAt", direction = "desc" } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
    sortBy,
    direction
  });

  return request(`/api/tasks?${params.toString()}`);
}

export async function getTask(taskId) {
  return request(`/api/tasks/${taskId}`);
}

export async function createTask(payload) {
  return request("/api/tasks", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateTask(taskId, payload) {
  return request(`/api/tasks/${taskId}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export async function deleteTask(taskId) {
  return request(`/api/tasks/${taskId}`, {
    method: "DELETE"
  });
}
