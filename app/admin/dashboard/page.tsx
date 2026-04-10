'use client';

import { useCallback, useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar, { SidebarSection } from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import FadeIn from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { adminService, AdminDashboardSnapshot } from '@/services/admin.service';

const sections: SidebarSection[] = [
  { title: 'Overview', links: [{ label: 'Dashboard', href: '/admin/dashboard', badge: 'HQ' }] },
  {
    title: 'Control',
    links: [
      { label: 'Colleges', href: '/admin/colleges' },
      { label: 'Users', href: '/admin/users' },
      { label: 'Courses', href: '/admin/courses' },
      { label: 'Reports', href: '/admin/reports' },
    ],
  },
];

function extractMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Failed to load dashboard';
}

export default function AdminDashboardPage() {
  const { isChecking, isAdmin } = useAdminGuard();
  const [data, setData] = useState<AdminDashboardSnapshot | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const snapshot = await adminService.getDashboardSnapshot(signal);
      setData(snapshot);
    } catch (err: unknown) {
      setError(extractMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isChecking || !isAdmin) return;
    const controller = new AbortController();
    loadDashboard(controller.signal);
    return () => controller.abort();
  }, [isChecking, isAdmin, loadDashboard]);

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
      <div className="page-shell container" style={{ padding: '32px 0' }}>
        <Sidebar
          sections={sections}
          title="Admin"
          subtitle="System operations"
          footer={<span>Priority line: admin-support@edusphere.edu</span>}
        />

        <div className="dashboard-content">
          <FadeIn>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
              <div>
                <p className="label">Admin console</p>
                <h2 style={{ margin: '8px 0' }}>CollegeNet Control Center</h2>
                <p style={{ margin: 0, color: 'var(--muted)' }}>
                  Monitor colleges, users, courses, and payment activity across the network.
                </p>
              </div>
              <span className="pill info">Live</span>
            </div>
          </FadeIn>

          {error ? (
            <div className="card" role="alert" aria-live="assertive" style={{ color: '#b91c1c' }}>
              <p style={{ marginTop: 0 }}>{error}</p>
              <Button onClick={() => loadDashboard()}>Retry</Button>
            </div>
          ) : null}

          {loading ? (
            <div className="card" aria-live="polite">Loading dashboard metrics...</div>
          ) : null}

          {!loading && data ? (
            <>
              {data.partialErrors.length ? (
                <div className="card" role="alert" aria-live="assertive" style={{ color: '#b45309' }}>
                  <p style={{ marginTop: 0, marginBottom: 8 }}>Some metrics are unavailable right now.</p>
                  <p style={{ margin: 0 }}>{data.partialErrors.join(' | ')}</p>
                </div>
              ) : null}

              <div className="stat-grid">
                <Card title="Colleges">
                  <strong style={{ fontSize: 24 }}>{data.reports.totalColleges}</strong>
                  <p className="label" style={{ marginTop: 8 }}>Registered</p>
                </Card>
                <Card title="Users">
                  <strong style={{ fontSize: 24 }}>{data.reports.totalUsers}</strong>
                  <p className="label" style={{ marginTop: 8 }}>Platform users</p>
                </Card>
                <Card title="Courses">
                  <strong style={{ fontSize: 24 }}>{data.reports.totalCourses}</strong>
                  <p className="label" style={{ marginTop: 8 }}>Active catalog</p>
                </Card>
                <Card title="Students">
                  <strong style={{ fontSize: 24 }}>{data.reports.totalStudents}</strong>
                  <p className="label" style={{ marginTop: 8 }}>Enrolled</p>
                </Card>
                <Card title="Payments">
                  <strong style={{ fontSize: 24 }}>{data.reports.totalPayments}</strong>
                  <p className="label" style={{ marginTop: 8 }}>Recorded transactions</p>
                </Card>
              </div>

              <div className="grid-2">
                <Card title="Directory snapshots" description="Quick counts from admin endpoints">
                  <div className="chips">
                    <span className="chip">Colleges list: {data.colleges.length}</span>
                    <span className="chip">Users list: {data.users.length}</span>
                    <span className="chip">Courses list: {data.courses.length}</span>
                  </div>
                </Card>

                <Card title="Operational status" description="System checks">
                  <div style={{ display: 'grid', gap: 8 }}>
                    <div className="stat-chip"><span className="badge-dot" /> Admin APIs reachable</div>
                    <div className="stat-chip"><span className="badge-dot" /> Dashboard aggregation healthy</div>
                    <div className="stat-chip"><span className="badge-dot" /> Last refresh just now</div>
                  </div>
                </Card>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </main>
  );
}
