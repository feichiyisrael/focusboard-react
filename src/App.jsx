import { useMemo, useState } from 'react';
import { initialTasks } from './data';
import TaskCard from './components/TaskCard';
import EmptyState from './components/EmptyState';

const FILTERS = ['All', 'Todo', 'In progress', 'Done'];
const EMPTY_QUERY = '';
const FILTER_LABELS = { All: 'All tasks', Todo: 'To do', 'In progress': 'In progress', Done: 'Completed' };

export default function App() {
  const [tasks] = useState(initialTasks);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState(EMPTY_QUERY);
  const [selectedIds, setSelectedIds] = useState(new Set());

  const visibleTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesFilter = filter === 'All' || task.status === filter;
      const matchesQuery = !normalizedQuery || `${task.title} ${task.owner}`.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query, tasks]);

  const toggleTask = (taskId) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  };

  return (
    <main className="app-shell" data-testid="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>FocusBoard</h1>
          <p>Keep the team focused on the work that matters.</p>
        </div>
      </header>
      <nav aria-label="Task filters" className="filters">
        {FILTERS.map((option) => (
          <button key={option} type="button" aria-pressed={filter === option} onClick={() => { setFilter(option); setSelectedIds(new Set()); }}>
            {FILTER_LABELS[option]}
          </button>
        ))}
      </nav>
      <label className="search-label">
        Search tasks
        <input aria-label="Search tasks" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by task or owner" />
      </label>
      <p className="task-count">Showing {visibleTasks.length} of {tasks.length} tasks</p>
      <div className="selection-toolbar">
        <p className="selection-summary" aria-live="polite">{selectedIds.size} selected</p>
        {selectedIds.size > 0 && <button type="button" onClick={() => setSelectedIds(new Set())}>Clear selection</button>}
      </div>
      <section aria-label="Task list" className="task-list">
        {visibleTasks.length === 0 ? <EmptyState filter={filter} /> : visibleTasks.map((task) => (
          <TaskCard key={task.id} task={task} selected={selectedIds.has(task.id)} onToggle={toggleTask} />
        ))}
      </section>
    </main>
  );
}
