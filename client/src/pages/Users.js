import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";

export default function Users() {
  const [data, setData] = useState({ users: [], page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(false);

  // Controls
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");
  const [page, setPage] = useState(1);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = { search, role, sortBy, order, page, limit: 8 };
      Object.keys(params).forEach((k) => params[k] === "" && delete params[k]);
      const { data } = await api.get("/users", { params });
      setData(data);
    } finally {
      setLoading(false);
    }
  }, [search, role, sortBy, order, page]);

  // Debounced fetch (so typing in search doesn't spam the API).
  useEffect(() => {
    const t = setTimeout(fetchUsers, 400);
    return () => clearTimeout(t);
  }, [fetchUsers]);

  // Clicking a column header sorts by it; clicking again flips direction.
  const toggleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
  };
  const arrow = (field) => (sortBy === field ? (order === "asc" ? " ▲" : " ▼") : "");

  // ---- CSV export ----
  // Fetches ALL users matching the current filters (not just this page),
  // turns them into CSV text, and triggers a browser download.
  const exportCSV = async () => {
    const params = { search, role, sortBy, order, page: 1, limit: 100000 };
    Object.keys(params).forEach((k) => params[k] === "" && delete params[k]);
    const { data } = await api.get("/users", { params });

    const headers = ["Name", "Email", "Role", "Created At"];
    const rows = data.users.map((u) => [
      u.name,
      u.email,
      u.role,
      new Date(u.createdAt).toLocaleString(),
    ]);

    // Wrap each cell in quotes and escape inner quotes, then join with commas.
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    // Create a temporary download link for the CSV blob.
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <div className="users-head">
        <h2>Users ({data.total})</h2>
        <button className="export-btn" onClick={exportCSV}>⬇ Export CSV</button>
      </div>

      {/* Toolbar: search + role filter */}
      <div className="toolbar">
        <input
          placeholder="Search name or email..."
          value={search}
          onChange={(e) => { setPage(1); setSearch(e.target.value); }}
        />
        <select value={role} onChange={(e) => { setPage(1); setRole(e.target.value); }}>
          <option value="">All roles</option>
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <table className="users-table">
        <thead>
          <tr>
            <th onClick={() => toggleSort("name")}>Name{arrow("name")}</th>
            <th onClick={() => toggleSort("email")}>Email{arrow("email")}</th>
            <th onClick={() => toggleSort("role")}>Role{arrow("role")}</th>
            <th onClick={() => toggleSort("createdAt")}>Joined{arrow("createdAt")}</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={4}>Loading...</td></tr>
          ) : data.users.length === 0 ? (
            <tr><td colSpan={4}>No users found.</td></tr>
          ) : (
            data.users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={`badge ${u.role}`}>{u.role}</span></td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {data.pages > 1 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
          <span>Page {data.page} of {data.pages}</span>
          <button disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
