import { createContext, useContext, useState, useCallback } from "react";
import api from "../api/axios.js";

// ─────────────────────────────────────────
// Step 1: Create the Context
// Think of this as an empty box that will
// hold all task-related data + functions.
// Any component can reach into this box.
// ─────────────────────────────────────────
const TaskContext = createContext();

// ─────────────────────────────────────────
// Step 2: Create the Provider
// This is the component that WRAPS your app
// and makes the context available everywhere.
// ─────────────────────────────────────────
export const TaskProvider = ({ children }) => {
  // ── State ──────────────────────────────
  const [tasks, setTasks] = useState([]); // list of task objects
  const [loading, setLoading] = useState(false); // true while any API call is running
  const [error, setError] = useState(null); // holds error message if API fails

  // ─────────────────────────────────────────
  // fetchTasks
  // GET /api/tasks
  // Loads the logged-in user's own tasks from DB
  // Called when the User Dashboard first loads
  // ─────────────────────────────────────────
  const fetchTasks = useCallback(async () => {
    // useCallback → prevents this function from being re-created on every render
    // important when you pass it as a dependency in useEffect
    setLoading(true);
    setError(null);

    try {
      const { data } = await api.get("/api/tasks");
      // data.tasks = array of task objects from the backend
      setTasks(data.tasks);
    } catch (err) {
      const message = err.response?.data?.message || "Failed to load tasks";
      setError(message);
      console.error("fetchTasks error:", message);
    } finally {
      setLoading(false); // always turn off loading whether success or fail
    }
  }, []);

  // ─────────────────────────────────────────
  // createTask
  // POST /api/tasks
  // Adds a new task for the logged-in user
  // taskData = { title, description, status }
  // ─────────────────────────────────────────
  const createTask = async (taskData) => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await api.post("/api/tasks", taskData);

      // Instead of re-fetching all tasks from the server,
      // we just add the new task to the existing list in state.
      // This makes the UI feel instant — no extra API call needed.
      setTasks((prevTasks) => [data.task, ...prevTasks]);

      return { success: true, task: data.task };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to create task";
      setError(message);
      console.error("createTask error:", message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────
  // updateTask
  // PUT /api/tasks/:id
  // Updates title, description, or status of a task
  // taskId  = the MongoDB _id of the task
  // updates = { title?, description?, status? } (send only what changed)
  // ─────────────────────────────────────────
  const updateTask = async (taskId, updates) => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await api.put(`/api/tasks/${taskId}`, updates);

      // Find the old task in the array and replace it with the updated one.
      // map() returns a new array — we never mutate state directly.
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task._id === taskId ? data.task : task)),
      );

      return { success: true, task: data.task };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to update task";
      setError(message);
      console.error("updateTask error:", message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────
  // deleteTask
  // DELETE /api/tasks/:id
  // Removes a task from the DB and from local state
  // ─────────────────────────────────────────
  const deleteTask = async (taskId) => {
    setLoading(true);
    setError(null);

    try {
      await api.delete(`/api/tasks/${taskId}`);

      // Remove the deleted task from local state using filter.
      // filter() returns a new array without the deleted task.
      setTasks((prevTasks) => prevTasks.filter((task) => task._id !== taskId));

      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to delete task";
      setError(message);
      console.error("deleteTask error:", message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────
  // clearError
  // Resets the error state
  // Call this when you dismiss an error message in the UI
  // ─────────────────────────────────────────
  const clearError = () => setError(null);

  // ─────────────────────────────────────────
  // Step 3: Pack everything into the value object
  // Every component that calls useTaskContext()
  // gets access to all of these
  // ─────────────────────────────────────────
  const value = {
    tasks, // array of task objects
    loading, // boolean — show spinner when true
    error, // string or null — show error message when not null
    fetchTasks, // call on dashboard mount
    createTask, // call on form submit
    updateTask, // call on edit form submit
    deleteTask, // call on delete button click
    clearError, // call on error dismiss
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

// ─────────────────────────────────────────
// Step 4: Custom Hook
// Instead of writing useContext(TaskContext)
// in every component, just write useTaskContext()
// ─────────────────────────────────────────
export const useTaskContext = () => {
  const context = useContext(TaskContext);

  // This guard makes sure you don't accidentally use
  // the context outside of the TaskProvider wrapper
  if (!context) {
    throw new Error("useTaskContext must be used inside <TaskProvider>");
  }

  return context;
};

export default TaskContext;
