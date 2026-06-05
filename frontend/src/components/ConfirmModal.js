import React from "react";

export default function ConfirmModal({ task, onConfirm, onCancel, loading }) {
  if (!task) return null;
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Delete Task?</h3>
        <p>
          You are about to delete <strong>"{task.title}"</strong>. This action
          cannot be undone.
        </p>
        <div className="modal-btns">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button
            className="btn-del"
            onClick={() => onConfirm(task._id)}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
