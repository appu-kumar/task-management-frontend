import { useEffect, useState } from "react";
import Layout from "../../components/Layout.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { getAllTasks, deleteAdminTask } from "../../api/adminApi.js";

const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  "in-progress": "bg-sky-50 text-sky-700 ring-sky-200",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

const TaskMonitoring = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getAllTasks();
      setTasks(data.tasks ?? data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    setDeletingId(id);
    try {
      await deleteAdminTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = tasks.filter((t) => {
    const ownerName = t.createdBy?.name || t.user?.name || "";
    const ownerEmail = t.createdBy?.email || t.user?.email || "";
    const q = search.toLowerCase();
    return (
      t.title?.toLowerCase().includes(q) ||
      ownerName.toLowerCase().includes(q) ||
      ownerEmail.toLowerCase().includes(q)
    );
  });

  return (
    <Layout>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Task Monitoring</h1>
          <p className="mt-1 text-slate-500">View and manage all tasks across users</p>
        </div>
        <input
          type="search"
          placeholder="Search tasks or users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:w-72"
        />
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        {loading ? (
          <LoadingSpinner label="Loading tasks..." />
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-500">No tasks found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">
                  <th className="px-6 py-4 font-semibold text-slate-600">Task</th>
                  <th className="px-6 py-4 font-semibold text-slate-600">Owner</th>
                  <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
                  <th className="px-6 py-4 font-semibold text-slate-600">Created</th>
                  <th className="px-6 py-4 font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((task) => (
                  <tr key={task._id} className="transition hover:bg-slate-50/50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{task.title}</p>
                      {task.description && (
                        <p className="mt-0.5 max-w-xs truncate text-xs text-slate-500">
                          {task.description}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-slate-700">
                        {task.createdBy?.name || task.user?.name || "—"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {task.createdBy?.email || task.user?.email || ""}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${STATUS_STYLES[task.status] || STATUS_STYLES.pending}`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {task.createdAt
                        ? new Date(task.createdAt).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        disabled={deletingId === task._id}
                        onClick={() => handleDelete(task._id)}
                        className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default TaskMonitoring;
