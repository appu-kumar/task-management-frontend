import { createContext, useContext, useState, useCallback } from "react";
import api from "../api/axios";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get("/tasks");
      setTasks(data.tasks ?? data);
    } catch (err) {
      const message = err.response?.data?.message || "Failed to load tasks";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (taskData) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post("/tasks", taskData);
      const task = data.task ?? data;
      setTasks((prev) => [task, ...prev]);
      return { success: true, task };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to create task";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (taskId, updates) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.put(`/tasks/${taskId}`, updates);
      const task = data.task ?? data;
      setTasks((prev) => prev.map((t) => (t._id === taskId ? task : t)));
      return { success: true, task };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to update task";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (taskId) => {
    setLoading(true);
    setError(null);
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to delete task";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        clearError,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used inside TaskProvider");
  }
  return context;
};

export default TaskContext;
