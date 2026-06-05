import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

export const getTasks = (params) => api.get("/tasks", { params });

export const getStats = () => api.get("/tasks/stats");

export const createTask = (data) => api.post("/tasks", data);

export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);

export const toggleTask = (id) => api.patch(`/tasks/${id}/toggle`);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);
