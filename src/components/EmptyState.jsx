export default function EmptyState({ title, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      {actionLabel && (
        <button type="button" className="primary-button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
