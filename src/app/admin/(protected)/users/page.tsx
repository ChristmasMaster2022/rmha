"use client";

import { ShieldAlert, Trash2, UserPlus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  role: "SUPER_ADMIN" | "EDITOR";
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [forbidden, setForbidden] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"SUPER_ADMIN" | "EDITOR">("EDITOR");

  const loadUsers = useCallback(async () => {
    const res = await fetch("/api/admin/users");
    if (res.status === 403) {
      setForbidden(true);
      setLoading(false);
      return;
    }
    if (res.ok) {
      const data = (await res.json()) as { items: AdminUserRow[] };
      setUsers(data.items);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/users")
      .then(async (res) => {
        if (!active) return;
        if (res.status === 403) {
          setForbidden(true);
          return;
        }
        if (res.ok) {
          const data = (await res.json()) as { items: AdminUserRow[] };
          setUsers(data.items);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name, password, role }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(data.error || "Не вдалося створити адміна");
      return;
    }
    setEmail("");
    setName("");
    setPassword("");
    await loadUsers();
  }

  async function handleDelete(id: string) {
    setError(null);
    const res = await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error || "Не вдалося видалити");
      return;
    }
    await loadUsers();
  }

  if (forbidden) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2">
        <ShieldAlert className="mx-auto h-8 w-8 text-amber-600" aria-hidden="true" />
        <h1 className="text-lg font-bold">Доступ обмежено</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Керувати іншими адміністраторами може лише Головний адміністратор (SUPER_ADMIN).
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Адміністратори</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Головний адмін може додавати редакторів та інших адміністраторів
        </p>
      </div>

      {error && (
        <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}

      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
      >
        <h2 className="text-sm font-bold">Додати адміністратора</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ім'я"
            className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
          />
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Пароль (мін. 8 символів)"
            className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as "SUPER_ADMIN" | "EDITOR")}
            className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
          >
            <option value="EDITOR">Редактор (EDITOR)</option>
            <option value="SUPER_ADMIN">Головний (SUPER_ADMIN)</option>
          </select>
        </div>
        <button
          type="submit"
          className="tap-target inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          <span>Створити акаунт</span>
        </button>
      </form>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        {loading ? (
          <p className="text-sm text-[var(--text-muted)]">Завантаження...</p>
        ) : (
          <ul className="divide-y divide-[var(--border)]">
            {users.map((u) => (
              <li key={u.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-bold">{u.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {u.email} ·{" "}
                    <span className="font-mono">
                      {u.role === "SUPER_ADMIN" ? "SUPER_ADMIN" : "EDITOR"}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(u.id)}
                  aria-label={`Видалити ${u.email}`}
                  className="tap-target inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-3 text-[var(--text-muted)] hover:border-red-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
