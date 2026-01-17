// src/services/taskService.js
import api from "./api";

export const fetchTasks = () => api.get("/api/tasks");

export const createTask = (data) => api.post("/api/tasks", data);

export const updateTaskStatus = (id, completed) =>
  api.patch(`/api/tasks/${id}`, { completed });

export const updateTask = (id, data) => api.put(`/api/tasks/${id}`, data);

export const deleteTask = (id) => api.delete(`/api/tasks/${id}`);
