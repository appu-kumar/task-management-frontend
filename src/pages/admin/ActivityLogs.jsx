import { useEffect, useState } from "react";
import Layout from "../../components/Layout.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { getActivityLogs } from "../../api/adminApi.js";

const ACTION_STYLES = {
  login: "bg-sky-50 text-sky-700 ring-sky-200",
  logout: "bg-slate-100 text-slate-600 ring-slate-200",
  register: "bg-violet-50 text-violet-700 ring-violet-200",
  create: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  update: "bg-amber-50 text-amber-700 ring-amber-200",
  delete: "bg-red-50 text-red-700 ring-red-200",
};

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const { data } = await getActivityLogs();
        setLogs(data.logs ?? data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load activity logs");
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, []);

  const actions = [...new Set(logs.map((l) => l.action).filter(Boolean))];

  const filtered =
    filter === "all" ? logs : logs.filter((l) => l.action === filter);

  return (
    <Layout>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Activity Logs</h1>
          <p className="mt-1 text-slate-500">Audit trail of user actions on the platform</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        >
          <option value="all">All actions</option>
          {actions.map((action) => (
            <option key={action} value={action}>
              {action}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        {loading ? (
          <LoadingSpinner label="Loading activity logs..." />
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-500">No activity logs found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">
                  <th className="px-6 py-4 font-semibold text-slate-600">Timestamp</th>
                  <th className="px-6 py-4 font-semibold text-slate-600">User</th>
                  <th className="px-6 py-4 font-semibold text-slate-600">Action</th>
                  <th className="px-6 py-4 font-semibold text-slate-600">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((log, i) => (
                  <tr key={log._id || i} className="transition hover:bg-slate-50/50">
                    <td className="px-6 py-4 text-slate-500">
                      {log.createdAt || log.timestamp
                        ? new Date(log.createdAt || log.timestamp).toLocaleString()
                        : "—"}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">
                        {log.user?.name || log.userName || "System"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {log.user?.email || log.userEmail || ""}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ${
                          ACTION_STYLES[log.action?.toLowerCase()] ||
                          "bg-slate-100 text-slate-600 ring-slate-200"
                        }`}
                      >
                        {log.action}
                      </span>
                    </td>
                    <td className="max-w-xs truncate px-6 py-4 text-slate-600">
                      {log.details || log.description || log.message || "—"}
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

export default ActivityLogs;
