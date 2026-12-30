import React from "react";

function TodoStats({ stats }) {
  const { total, active, completed, overdue, dueToday, completionRate } = stats;

  return (
    <section className="stats-panel" aria-label="Task statistics">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{active}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{completed}</span>
          <span className="stat-label">Done</span>
        </div>
        <div className="stat-card">
          <span className={`stat-value ${overdue > 0 ? "stat-danger" : ""}`}>
            {overdue}
          </span>
          <span className="stat-label">Overdue</span>
        </div>
      </div>

      <div className="progress-wrapper">
        <div className="progress-header">
          <span>
            Completion: <strong>{completionRate}%</strong>
          </span>
          {dueToday > 0 && (
            <span className="due-today-note">{dueToday} due today</span>
          )}
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall task completion"
        >
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
}

export default TodoStats;
