import { useState } from "react";
import { STATUSES, formatStatus } from "../utils/taskUtils.js";

export default function TaskForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: initialValues?.title || "",
    description: initialValues?.description || "",
    status: initialValues?.status || "TODO"
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status
      });
    } catch (exception) {
      setError(exception.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {error && <div className="alert error">{error}</div>}

      <label>
        <span>Title</span>
        <input
          name="title"
          value={form.title}
          onChange={updateField}
          placeholder="Write a short task title"
          maxLength={120}
          required
        />
      </label>

      <label>
        <span>Description</span>
        <textarea
          name="description"
          value={form.description}
          onChange={updateField}
          placeholder="Add task details"
          rows={8}
          maxLength={1000}
        />
      </label>

      <label>
        <span>Status</span>
        <select name="status" value={form.status} onChange={updateField}>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {formatStatus(status)}
            </option>
          ))}
        </select>
      </label>

      <div className="form-actions">
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-button" disabled={saving}>
          {saving ? "Saving" : submitLabel}
        </button>
      </div>
    </form>
  );
}
