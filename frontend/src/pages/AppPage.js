import React, { useState, useEffect, useCallback } from "react";
import * as api from "../utils/api";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import ConfirmModal from "../components/ConfirmModal";

export default function AppPage({ onHome }) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, completed: 0, overdue: 0 });
  const [counts, setCounts] = useState({ total: 0, active: 0, completed: 0 });
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [delTask, setDelTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState("");

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter !== "all") params.status = filter;
      if (search.trim()) params.search = search.trim();
      const res = await api.getTasks(params);
      setTasks(res.data.data);
      setCounts(res.data.counts);
    } catch {
      notify("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  const loadStats = useCallback(async () => {
    try {
      const res = await api.getStats();
      setStats(res.data.data);
    } catch {}
  }, []);

  useEffect(() => { loadTasks(); }, [filter]); // eslint-disable-line
  useEffect(() => { loadStats(); }, []); // eslint-disable-line

  // debounced search
  useEffect(() => {
    const t = setTimeout(() => { loadTasks(); }, 350);
    return () => clearTimeout(t);
  }, [search]); // eslint-disable-line

  const refresh = () => { loadTasks(); loadStats(); };

  const handleCreate = async (data) => {
    setSaving(true);
    try {
      await api.createTask(data);
      setShowForm(false);
      notify("Task added!");
      refresh();
    } catch (e) {
      notify(e.response?.data?.message || "Error creating task");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (data) => {
    setSaving(true);
    try {
      await api.updateTask(editTask._id, data);
      setEditTask(null);
      notify("Task updated!");
      refresh();
    } catch (e) {
      notify(e.response?.data?.message || "Error updating task");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (id) => {
    try {
      await api.toggleTask(id);
      refresh();
    } catch {
      notify("Error updating task");
    }
  };

  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      await api.deleteTask(id);
      setDelTask(null);
      notify("Task deleted");
      refresh();
    } catch {
      notify("Error deleting task");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 16, right: 16, zIndex: 999,
          background: "#1f2937", color: "#fff", padding: "10px 18px",
          borderRadius: 8, fontSize: 13, fontWeight: 500,
          boxShadow: "0 4px 16px rgba(0,0,0,.25)"
        }}>
          {toast}
        </div>
      )}

      {/* Navbar */}
      <nav className="navbar">
        <h1>Task<span>Flow</span></h1>
        <button
          onClick={onHome}
          style={{
            background: "none", border: "1px solid #e5e7eb",
            borderRadius: 6, padding: "6px 14px", cursor: "pointer",
            fontSize: 13, color: "#374151"
          }}
        >
          ← Home
        </button>
      </nav>

      <div className="container">

        {/* Stats */}
        <div className="stats">
          <div className="stat">
            <div className="stat-n indigo">{stats.total}</div>
            <div className="stat-l">Total</div>
          </div>
          <div className="stat">
            <div className="stat-n blue">{stats.active}</div>
            <div className="stat-l">Active</div>
          </div>
          <div className="stat">
            <div className="stat-n green">{stats.completed}</div>
            <div className="stat-l">Done</div>
          </div>
          <div className="stat">
            <div className="stat-n red">{stats.overdue}</div>
            <div className="stat-l">Overdue</div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
            />
          </div>

          <div className="filters">
            <button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>
              All
            </button>
            <button className={filter === "active" ? "on" : ""} onClick={() => setFilter("active")}>
              Active ({counts.active})
            </button>
            <button className={filter === "completed" ? "on" : ""} onClick={() => setFilter("completed")}>
              Done ({counts.completed})
            </button>
          </div>

          <button className="btn-add" onClick={() => { setShowForm((v) => !v); setEditTask(null); }}>
            + New Task
          </button>
        </div>

        {/* Add Form */}
        {showForm && !editTask && (
          <TaskForm
            onSave={handleCreate}
            onCancel={() => setShowForm(false)}
            saving={saving}
          />
        )}

        {/* Task List */}
        {loading ? (
          <div className="task-list">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skel-card">
                <div className="skel" style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div className="skel" style={{ height: 13, width: "50%", marginBottom: 8 }} />
                  <div className="skel" style={{ height: 10, width: "30%" }} />
                </div>
              </div>
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty">
            <div style={{ fontSize: 36 }}>{search ? "🔍" : "📋"}</div>
            <p>
              {search
                ? `No tasks found for "${search}"`
                : filter === "completed"
                ? "No completed tasks yet."
                : "No tasks yet. Click '+ New Task' to get started."}
            </p>
          </div>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onEdit={(t) => { setEditTask(t); setShowForm(false); }}
                onDelete={setDelTask}
              />
            ))}
          </div>
        )}

        {tasks.length > 0 && (
          <p style={{ textAlign: "center", color: "#9ca3af", fontSize: 12, marginTop: 16 }}>
            {tasks.length} task{tasks.length !== 1 ? "s" : ""} shown
          </p>
        )}
      </div>

      {/* Edit Modal */}
      {editTask && (
        <div className="overlay" onClick={() => setEditTask(null)}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <TaskForm
              task={editTask}
              onSave={handleUpdate}
              onCancel={() => setEditTask(null)}
              saving={saving}
            />
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      <ConfirmModal
        task={delTask}
        onConfirm={handleDelete}
        onCancel={() => setDelTask(null)}
        loading={deleting}
      />
    </div>
  );
}
