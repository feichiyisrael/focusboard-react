export default function EmptyState({ filter }) {
  return (
    <div className="empty-state" role="status">
      <h2>No tasks found</h2>
      <p>There are no tasks in the “{filter}” view.</p>
    </div>
  );
}
