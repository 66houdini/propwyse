"use client";
import { useEffect, useState } from "react";
import { getUsers, User } from "../../lib/api";
import Link from "next/link";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message || "Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Users</h2>
        <Link
          href="/users/create"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create User
        </Link>
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Loading users...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {!loading && !error && users.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No users found. Create one to get started!
        </div>
      )}

      <div className="grid gap-4">
        {users.map((u) => (
          <Link
            key={u.id}
            href={`/users/${u.id}`}
            className="bg-white p-5 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  {u.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{u.email}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">
                  {new Date(u.createdAt).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(u.createdAt).toLocaleTimeString()}
                </p>
              </div>
            </div>
            <div className="mt-3 text-xs font-mono text-gray-400">
              ID: {u.id}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
