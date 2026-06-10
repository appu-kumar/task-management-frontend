import api from "./axios";

export const getAllUsers = () => api.get("/admin/users");

export const deleteUser = (id) => api.delete(`/admin/users/${id}`);

export const updateUserStatus = (id, isActive) =>
  api.put(`/admin/users/${id}/status`, {
    status: isActive ? "active" : "inactive",
  });

export const getAllTasks = () => api.get("/admin/tasks");

export const deleteAdminTask = (id) => api.delete(`/admin/tasks/${id}`);

export const getActivityLogs = () => api.get("/admin/logs");
