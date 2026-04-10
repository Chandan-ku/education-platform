'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar, { SidebarSection } from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import FadeIn from '@/components/animations/FadeIn';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { adminService } from '@/services/admin.service';
import { User } from '@/types/api.types';

const sections: SidebarSection[] = [
  { title: 'Overview', links: [{ label: 'Dashboard', href: '/admin/dashboard' }] },
  {
    title: 'Control',
    links: [
      { label: 'Colleges', href: '/admin/colleges' },
      { label: 'Users', href: '/admin/users', badge: 'IAM' },
      { label: 'Courses', href: '/admin/courses' },
      { label: 'Reports', href: '/admin/reports' },
    ],
  },
];

type SortField = 'fullName' | 'email' | 'role';

function asMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Failed to load users';
}

export default function AdminUsersPage() {
  const { isChecking, isAdmin } = useAdminGuard();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortField>('fullName');

  const loadUsers = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const list = await adminService.getUsers(signal);
      setUsers(list);
    } catch (err: unknown) {
      setError(asMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isChecking || !isAdmin) return;
    const controller = new AbortController();
    loadUsers(controller.signal);
    return () => controller.abort();
  }, [isChecking, isAdmin, loadUsers]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = q
      ? users.filter((user) =>
          [user.fullName, user.email, user.role, user.phone ?? '']
            .join(' ')
            .toLowerCase()
            .includes(q)
        )
      : users;

    return [...base].sort((a, b) => {
      const left = String(a[sortBy] ?? '').toLowerCase();
      const right = String(b[sortBy] ?? '').toLowerCase();
      return left.localeCompare(right);
    });
  }, [search, sortBy, users]);

  if (isChecking || !isAdmin) {
    return (
      <main>
        <Navbar subdued />
        <div className="container" style={{ padding: '28px 0' }}>
          <div className="card">Checking admin access...</div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: '28px 0' }}>
        <Sidebar sections={sections} title="Admin" subtitle="Identity & access" />

        <div style={{ padding: '0 12px', display: 'grid', gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <div>
                <p className="label">Users</p>
                <h2 style={{ margin: '4px 0 6px' }}>Identity directory</h2>
                <p style={{ margin: 0, color: 'var(--muted)' }}>Search and inspect platform users by role</p>
              </div>
              <span className="pill info">Total: {users.length}</span>
            </div>
          </FadeIn>

          {error ? (
            <div className="card" role="alert" aria-live="assertive" style={{ color: '#b91c1c' }}>
              {error}
            </div>
          ) : null}

          <Card title="User directory" description="Source: /api/admin/users">
            <div style={{ display: 'grid', gap: 12, marginTop: 10 }}>
              <div className="form-grid">
                <div>
                  <label htmlFor="user-search" className="label">Search</label>
                  <input
                    id="user-search"
                    className="input"
                    placeholder="Search by name, email, role, phone"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="user-sort" className="label">Sort by</label>
                  <select
                    id="user-sort"
                    className="select"
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value as SortField)}
                  >
                    <option value="fullName">Name</option>
                    <option value="email">Email</option>
                    <option value="role">Role</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div aria-live="polite">Loading users...</div>
              ) : (
                <div className="table">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Phone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.length ? (
                        filteredUsers.map((user) => (
                          <tr key={user.id}>
                            <td>{user.fullName}</td>
                            <td>{user.email}</td>
                            <td>
                              <span className={`pill ${user.role === 'ADMIN' ? 'info' : user.role === 'COLLEGE' ? 'warning' : 'success'}`}>
                                {user.role}
                              </span>
                            </td>
                            <td>{user.phone ?? '-'}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4}>No users found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
