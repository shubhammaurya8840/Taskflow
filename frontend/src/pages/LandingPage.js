import React from "react";

export default function LandingPage({ onStart }) {
  return (
    <div className="landing">
      <nav className="navbar">
        <h1>
          Task<span>Flow</span>
        </h1>

        <button className="btn-start nav-btn" onClick={onStart}>
          Launch App
        </button>
      </nav>

      <section className="hero">
        <div className="hero-badge">MERN Stack Project</div>

        <h2>
          Organize Your Work
          <br />
          With Ease
        </h2>

        <p>
          A modern task management application built using MongoDB, Express,
          React and Node.js. Create, organize and track your daily tasks
          efficiently.
        </p>

        <button className="btn-start" onClick={onStart}>
          Get Started →
        </button>
      </section>

      <section className="features">
        <div className="feat">
          <div className="feat-icon">✅</div>
          <h4>Task Management</h4>
          <p>Create, edit and organize tasks with ease.</p>
        </div>

        <div className="feat">
          <div className="feat-icon">🔍</div>
          <h4>Smart Search</h4>
          <p>Quickly find tasks using search and filters.</p>
        </div>

        <div className="feat">
          <div className="feat-icon">📈</div>
          <h4>Progress Tracking</h4>
          <p>Monitor active, completed and overdue tasks.</p>
        </div>

        <div className="feat">
          <div className="feat-icon">☁️</div>
          <h4>Cloud Storage</h4>
          <p>Data remains safely stored in MongoDB Atlas.</p>
        </div>
      </section>
    </div>
  );
}
