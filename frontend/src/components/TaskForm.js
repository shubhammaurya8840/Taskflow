import React, { useState, useEffect } from "react";

const blank = { title: "", description: "", due_date: "", priority: "medium" };

export default function TaskForm({ task, onSave, onCancel, saving }) {
  const [form, setForm] = useState(blank);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        due_date: task.due_date ? task.due_date.split("T")[0] : "",
        priority: task.priority || "medium",
      });
    } else {
      setForm(blank);
    }
    setErr("");
  }, [task]);

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setErr("Title is required"); return; }
    await onSave({
      title: form.title.trim(),
      description: form.description.trim(),
      due_date: form.due_date || null,
      priority: form.priority,
    });
  };

  return (
    <div className="form-card">
      <h3>{task ? "Edit Task" : "Add New Task"}</h3>
      <form onSubmit={submit}>
        <div className="field">
          <label>Title *</label>
          <input
            name="title"
            value={form.title}
            onChange={set}
            placeholder="What needs to be done?"
            autoFocus
          />
          {err && <span className="err">{err}</span>}
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={set}
            placeholder="Add details (optional)"
          />
        </div>

        <div className="form-row">
          <div className="field">
            <label>Due Date</label>
            <input type="date" name="due_date" value={form.due_date} onChange={set} />
          </div>
          <div className="field">
            <label>Priority</label>
            <select name="priority" value={form.priority} onChange={set}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="form-btns">
          <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn-save" disabled={saving}>
            {saving ? "Saving..." : task ? "Update Task" : "Add Task"}
          </button>
        </div>
      </form>
    </div>
  );
}
