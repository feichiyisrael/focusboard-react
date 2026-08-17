export default function TaskCard({ task, selected = false, onToggle = () => {} }) {
  return (
    <article data-task-id={task.id} className={`task-card${selected ? ' is-selected' : ''}`} aria-label={`${task.title} task`}>
      <input type="checkbox" aria-label={`Select ${task.title}`} checked={selected} onChange={() => onToggle(task.id)} />
      <div>
        <h2>{task.title}</h2>
        <p>Owner: {task.owner}</p>
      </div>
      <div className="task-meta">
        <span className="status">{task.status}</span>
        <span>{task.priority} priority</span>
      </div>
    </article>
  );
}
