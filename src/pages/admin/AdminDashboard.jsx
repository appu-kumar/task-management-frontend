import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout.jsx";
import StatCard from "../../components/StatCard.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { getAllUsers, getAllTasks } from "../../api/adminApi.js";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTasks: 0,
    completed: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const [usersRes, tasksRes] = await Promise.all([
          getAllUsers(),
          getAllTasks(),
        ]);

        const users = usersRes.data.users ?? usersRes.data;
        const tasks = tasksRes.data.tasks ?? tasksRes.data;

        setStats({
          totalUsers: users.length,
          totalTasks: tasks.length,
          completed: tasks.filter((t) => t.status === "completed").length,
          pending: tasks.filter((t) => t.status === "pending").length,
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  if (loading) return <Layout><LoadingSpinner label="Loading analytics..." /></Layout>;

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="mt-1 text-slate-500">
          Overview of users, tasks, and platform activity
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          subtitle="Registered accounts"
          color="indigo"
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
        <StatCard
          title="Total Tasks"
          value={stats.totalTasks}
          subtitle="Across all users"
          color="sky"
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
        />
        <StatCard
          title="Completed Tasks"
          value={stats.completed}
          subtitle="Marked as done"
          color="emerald"
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Pending Tasks"
          value={stats.pending}
          subtitle="Awaiting action"
          color="amber"
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
          <p className="mt-1 text-sm text-slate-500">Jump to admin management pages</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { href: "/admin/users", label: "Manage Users", desc: "View & control accounts" },
              { href: "/admin/tasks", label: "Monitor Tasks", desc: "All user tasks" },
              { href: "/admin/logs", label: "Activity Logs", desc: "Audit trail" },
            ].map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="group rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50"
              >
                <p className="font-medium text-slate-900 group-hover:text-indigo-700">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-lg shadow-indigo-200">
          <h2 className="text-lg font-semibold">Platform Health</h2>
          <p className="mt-2 text-sm text-indigo-100">
            Completion rate across all tasks
          </p>
          <p className="mt-4 text-4xl font-bold">
            {stats.totalTasks > 0
              ? Math.round((stats.completed / stats.totalTasks) * 100)
              : 0}
            %
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white transition-all"
              style={{
                width: `${
                  stats.totalTasks > 0
                    ? (stats.completed / stats.totalTasks) * 100
                    : 0
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
