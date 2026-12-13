import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MailOpen,
  RefreshCw,
  Search,
  Trash2,
  User,
} from "lucide-react";

import {
  AUTH_LOGIN_URL,
  AUTH_ME_URL,
  CONTACT_API_URL,
  contactDetailUrl,
} from "@/lib/api";

const TOKEN_STORAGE_KEY = "tabogaal_admin_token";

async function safeJson(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(AUTH_LOGIN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await safeJson(res);

      if (res.ok && data?.success && data?.token) {
        onLogin(data.token, data.user);
      } else {
        setError(data?.message || data?.detail || "Invalid credentials.");
      }
    } catch {
      setError("Could not reach the backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-[82vh] items-center justify-center bg-black px-4 py-28 text-[#e6e1d7]">
      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md rounded-2xl border border-[#6b5545]/40 bg-[#1a1d18]/90 p-8 shadow-2xl backdrop-blur"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#c8b4a0]/30 bg-[#6b5545]/20 text-[#c8b4a0]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-semibold text-[#f8f7f5]">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-[#c8b4a0]/80">
            Sign in with your Django staff account to manage contact messages.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-sm text-[#c8b4a0]"
            >
              Username or Email
            </label>
            <input
              id="admin-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full rounded-lg border border-[#6b5545]/40 bg-black/60 px-4 py-2.5 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm text-[#c8b4a0]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-[#6b5545]/40 bg-black/60 px-4 py-2.5 pr-11 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-3 flex items-center text-[#c8b4a0]/70 hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-700/40 bg-red-900/30 px-3.5 py-2.5 text-sm text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#6b5545] to-[#c8b4a0] px-5 py-2.5 font-medium text-black transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in…
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </Motion.div>
    </section>
  );
}

export default function Dashboard() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) || "");
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));

  const [messages, setMessages] = useState([]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [filter, setFilter] = useState("all"); // all | unread | read
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken("");
    setUser(null);
    setMessages([]);
    setSelectedId(null);
    setConfirmDeleteId(null);
  }, []);

  const authHeaders = useMemo(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const fetchMessages = useCallback(async () => {
    if (!token) return;
    setLoadingMsgs(true);
    setErrorMsg("");

    try {
      const res = await fetch(CONTACT_API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        logout();
        return;
      }
      const data = await safeJson(res);
      if (!res.ok || !Array.isArray(data)) {
        setErrorMsg(data?.detail || "Failed to load messages.");
        return;
      }
      setMessages(data);
      setSelectedId((prev) => {
        if (prev && data.some((m) => m.id === prev)) return prev;
        return data[0]?.id ?? null;
      });
    } catch {
      setErrorMsg("Could not connect to the backend server.");
    } finally {
      setLoadingMsgs(false);
    }
  }, [token, logout]);

  useEffect(() => {
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(AUTH_ME_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          if (!cancelled) logout();
          return;
        }
        const me = await safeJson(res);
        if (!cancelled) {
          setUser(me);
          setCheckingAuth(false);
          fetchMessages();
        }
      } catch {
        if (!cancelled) {
          setErrorMsg("Could not verify session with backend.");
          setCheckingAuth(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token, logout, fetchMessages]);

  const handleLogin = (newToken, loggedInUser) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
    setToken(newToken);
    setUser(loggedInUser);
  };

  const toggleReadStatus = async (msg) => {
    setBusyId(msg.id);
    setErrorMsg("");
    try {
      const res = await fetch(contactDetailUrl(msg.id), {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ is_read: !msg.is_read }),
      });
      if (res.status === 401 || res.status === 403) {
        logout();
        return;
      }
      const updated = await safeJson(res);
      if (res.ok && updated) {
        setMessages((prev) => prev.map((m) => (m.id === msg.id ? updated : m)));
      } else {
        setErrorMsg("Could not update message status.");
      }
    } catch {
      setErrorMsg("Network error while updating message.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    setBusyId(id);
    setErrorMsg("");
    try {
      const res = await fetch(contactDetailUrl(id), {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        logout();
        return;
      }
      if (res.ok) {
        setMessages((prev) => {
          const next = prev.filter((m) => m.id !== id);
          if (selectedId === id) {
            setSelectedId(next[0]?.id ?? null);
          }
          return next;
        });
        setConfirmDeleteId(null);
      } else {
        setErrorMsg("Failed to delete message.");
      }
    } catch {
      setErrorMsg("Network error while deleting message.");
    } finally {
      setBusyId(null);
    }
  };

  const stats = useMemo(() => {
    const total = messages.length;
    const unread = messages.filter((m) => !m.is_read).length;
    return { total, unread, read: total - unread };
  }, [messages]);

  const filteredMessages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      if (filter === "unread" && m.is_read) return false;
      if (filter === "read" && !m.is_read) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, filter, search]);

  const selectedMessage = useMemo(
    () => filteredMessages.find((m) => m.id === selectedId) || filteredMessages[0] || null,
    [filteredMessages, selectedId]
  );

  if (checkingAuth) {
    return (
      <section className="flex min-h-[80vh] items-center justify-center bg-black text-[#c8b4a0]">
        <Loader2 className="h-7 w-7 animate-spin" />
      </section>
    );
  }

  if (!token) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <section className="min-h-screen bg-black px-4 pb-20 pt-28 text-[#e6e1d7] md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-[#6b5545]/30 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-light tracking-tight text-[#f8f7f5]">
              Message Dashboard
            </h1>
            <p className="mt-1 text-sm text-[#c8b4a0]">
              Review, mark as read, or remove contact form submissions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6b5545]/40 bg-[#1a1d18] px-3 py-1.5 text-xs text-[#c8b4a0]">
                <User className="h-3.5 w-3.5" />
                {user.username}
              </span>
            )}
            <button
              type="button"
              onClick={fetchMessages}
              disabled={loadingMsgs}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#6b5545]/40 bg-[#1a1d18] px-3.5 py-2 text-sm text-[#e6e1d7] transition hover:border-[#c8b4a0]/60 disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${loadingMsgs ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-700/40 bg-red-950/30 px-3.5 py-2 text-sm text-red-300 transition hover:bg-red-900/40"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total Messages", value: stats.total, icon: <Inbox className="h-5 w-5" /> },
            { label: "Unread", value: stats.unread, icon: <Mail className="h-5 w-5" /> },
            { label: "Read", value: stats.read, icon: <MailOpen className="h-5 w-5" /> },
          ].map(({ label, value, icon }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-xl border border-[#6b5545]/30 bg-[#1a1d18] p-5"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-[#c8b4a0]/80">{label}</p>
                <p className="mt-1 text-3xl font-semibold text-[#f8f7f5]">{value}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#6b5545]/20 text-[#c8b4a0]">
                {icon}
              </div>
            </div>
          ))}
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 rounded-lg border border-red-700/40 bg-red-900/30 px-4 py-3 text-sm text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Filter + Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2">
            {[
              { id: "all", label: `All (${stats.total})` },
              { id: "unread", label: `Unread (${stats.unread})` },
              { id: "read", label: `Read (${stats.read})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  filter === tab.id
                    ? "bg-[#6b5545] text-white"
                    : "border border-[#6b5545]/30 bg-[#1a1d18] text-[#c8b4a0] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c8b4a0]/60" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, message…"
              className="w-full rounded-lg border border-[#6b5545]/30 bg-[#1a1d18] py-2 pl-9 pr-3 text-sm text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
            />
          </div>
        </div>

        {/* Inbox Layout */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Message List */}
          <div className="space-y-2.5 lg:col-span-5">
            {loadingMsgs && messages.length === 0 ? (
              <div className="flex h-48 items-center justify-center rounded-xl border border-[#6b5545]/30 bg-[#1a1d18]/60">
                <Loader2 className="h-6 w-6 animate-spin text-[#c8b4a0]" />
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="flex h-48 flex-col items-center justify-center rounded-xl border border-[#6b5545]/30 bg-[#1a1d18]/60 px-6 text-center text-sm text-[#c8b4a0]/70">
                <Inbox className="mb-2 h-7 w-7 opacity-60" />
                No messages match this view.
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isSelected = selectedMessage?.id === msg.id;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(msg.id);
                      setConfirmDeleteId(null);
                    }}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-[#c8b4a0] bg-[#1a1d18]"
                        : "border-[#6b5545]/30 bg-[#1a1d18]/50 hover:bg-[#1a1d18]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {!msg.is_read && (
                          <span
                            title="Unread"
                            className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#c8b4a0]"
                          />
                        )}
                        <span className="font-semibold text-[#f8f7f5]">{msg.name}</span>
                      </div>
                      <span className="shrink-0 text-xs text-[#c8b4a0]/70">
                        {formatDate(msg.created_at)}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#c8b4a0]">{msg.email}</p>
                    <p className="mt-2 line-clamp-2 text-sm text-[#e6e1d7]/80">
                      {msg.message}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Selected Message Detail */}
          <div className="lg:col-span-7">
            {selectedMessage ? (
              <div className="rounded-xl border border-[#6b5545]/30 bg-[#1a1d18] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#6b5545]/25 pb-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-xl font-semibold text-[#f8f7f5]">
                        {selectedMessage.name}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          selectedMessage.is_read
                            ? "border border-[#6b5545]/40 bg-black/40 text-[#c8b4a0]"
                            : "bg-[#c8b4a0]/20 text-[#c8b4a0]"
                        }`}
                      >
                        {selectedMessage.is_read ? "Read" : "Unread"}
                      </span>
                    </div>
                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="mt-1 inline-block text-sm text-[#c8b4a0] hover:underline"
                    >
                      {selectedMessage.email}
                    </a>
                    <p className="mt-1 text-xs text-[#c8b4a0]/70">
                      Received {formatDate(selectedMessage.created_at)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === selectedMessage.id}
                      onClick={() => toggleReadStatus(selectedMessage)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#6b5545]/40 bg-black/40 px-3 py-1.5 text-xs font-medium text-[#e6e1d7] transition hover:border-[#c8b4a0] disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {selectedMessage.is_read ? "Mark Unread" : "Mark as Read"}
                    </button>

                    <a
                      href={`mailto:${selectedMessage.email}?subject=Re: Your inquiry to Tab Ogaal`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#6b5545] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#8a7060]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Reply
                    </a>

                    {confirmDeleteId === selectedMessage.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={busyId === selectedMessage.id}
                          onClick={() => handleDelete(selectedMessage.id)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-[#6b5545]/40 px-2.5 py-1.5 text-xs text-[#c8b4a0] hover:text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selectedMessage.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-700/40 bg-red-950/30 px-3 py-1.5 text-xs font-medium text-red-300 transition hover:bg-red-900/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-5 whitespace-pre-wrap leading-relaxed text-[#e6e1d7]">
                  {selectedMessage.message}
                </div>
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-[#6b5545]/30 bg-[#1a1d18]/40 text-sm text-[#c8b4a0]/70">
                Select a message to inspect its contents.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
