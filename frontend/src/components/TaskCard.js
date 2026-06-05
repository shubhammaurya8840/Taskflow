import React from "react";
import { format, isPast, parseISO } from "date-fns";

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const isOverdue =
    task.due_date &&
    task.status === "active" &&
    isPast(new Date(task.due_date));

  const dueLabel = task.due_date
    ? format(parseISO(task.due_date.split("T")[0]), "MMM d, yyyy")
    : null;

  const classes = [
    "task-card",
    isOverdue ? "overdue" : "",
    task.status === "completed" ? "completed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <button
        className={`check-btn ${task.status === "completed" ? "checked" : ""}`}
        onClick={() => onToggle(task._id)}
        title="Toggle complete"
      >
        {task.status === "completed" && "✓"}
      </button>

      <div className="task-body">
        <p className={`task-title ${task.status === "completed" ? "done" : ""}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}
        <div className="task-meta">
          <span className={`dot ${task.priority || "medium"}`} title={task.priority} />
          {isOverdue && (
            <span className="tag overdue">Overdue · {dueLabel}</span>
          )}
          {!isOverdue && dueLabel && task.status === "active" && (
            <span className="tag due">Due {dueLabel}</span>
          )}
          {task.status === "completed" && (
            <span className="tag done">Completed</span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">✏️</button>
        <button className="icon-btn del" onClick={() => onDelete(task)} title="Delete">🗑️</button>
      </div>
    </div>
  );
}
