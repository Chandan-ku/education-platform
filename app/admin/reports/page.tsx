'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar, { SidebarSection } from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import FadeIn from '@/components/animations/FadeIn';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { adminService } from '@/services/admin.service';
import { AdminReportResponse } from '@/types/api.types';

const sections: SidebarSection[] = [
  { title: 'Overview', links: [{ label: 'Dashboard', href: '/admin/dashboard' }] },
  {
    title: 'Control',
    links: [
      { label: 'Colleges', href: '/admin/colleges' },
      { label: 'Users', href: '/admin/users' },
      { label: 'Courses', href: '/admin/courses' },
      { label: 'Reports', href: '/admin/reports', badge: 'BI' },
    ],
  },
];

function extractError(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Failed to load reports';
}

export default function AdminReportsPage() {
  const { isChecking, isAdmin } = useAdminGuard();
  const [reports, setReports] = useState<AdminReportResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadReports = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminService.getReports(signal);
      setReports(data);
    } catch (err: unknown) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isChecking || !isAdmin) return;
    const controller = new AbortController();
    loadReports(controller.signal);
    return () => controller.abort();
  }, [isChecking, isAdmin, loadReports]);

  const metrics = useMemo(() => {
    if (!reports) return null;
    const usersPerCollege = reports.totalColleges > 0 ? (reports.totalUsers / reports.totalColleges).toFixed(2) : '0.00';
    const studentsPerCourse = reports.totalCourses > 0 ? (reports.totalStudents / reports.totalCourses).toFixed(2) : '0.00';
    return { usersPerCollege, studentsPerCourse };
  }, [reports]);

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
        <Sidebar sections={sections} title="Admin" subtitle="Analytics & governance" />

        <div style={{ padding: '0 12px', display: 'grid', gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <div>
                <p className="label">Reports</p>
                <h2 style={{ margin: '4px 0 6px' }}>Aggregated admin reporting</h2>
                <p style={{ margin: 0, color: 'var(--muted)' }}>Live metrics from /api/admin/reports</p>
              </div>
              <span className="pill info">Live aggregate</span>
            </div>
          </FadeIn>

          {error ? (
            <div className="card" role="alert" aria-live="assertive" style={{ color: '#b91c1c' }}>
              {error}
            </div>
          ) : null}

          {loading ? (
            <div className="card" aria-live="polite">Loading reports...</div>
          ) : null}

          {!loading && reports ? (
            <>
              <div className="stat-grid">
                <Card title="Total colleges"><strong style={{ fontSize: 24 }}>{reports.totalColleges}</strong></Card>
                <Card title="Total users"><strong style={{ fontSize: 24 }}>{reports.totalUsers}</strong></Card>
                <Card title="Total students"><strong style={{ fontSize: 24 }}>{reports.totalStudents}</strong></Card>
                <Card title="Total courses"><strong style={{ fontSize: 24 }}>{reports.totalCourses}</strong></Card>
                <Card title="Total payments"><strong style={{ fontSize: 24 }}>{reports.totalPayments}</strong></Card>
              </div>

              <Card title="Derived indicators" description="Operational ratios">
                <div className="table" style={{ marginTop: 10 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Value</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Users per college</td>
                        <td>{metrics?.usersPerCollege}</td>
                        <td>Total users / total colleges</td>
                      </tr>
                      <tr>
                        <td>Students per course</td>
                        <td>{metrics?.studentsPerCourse}</td>
                        <td>Total students / total courses</td>
                      </tr>
                      <tr>
                        <td>Payments per student</td>
                        <td>{reports.totalStudents > 0 ? (reports.totalPayments / reports.totalStudents).toFixed(2) : '0.00'}</td>
                        <td>Total payments / total students</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Card>

              <Card title="Actions" description="Placeholders until export APIs are added">
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {['Download payments', 'Export attendance', 'Audit logs', 'Schedule email'].map((item) => (
                    <span key={item} className="pill status">{item}</span>
                  ))}
                </div>
              </Card>
            </>
          ) : null}
        </div>
      </div>
    </main>
  );
}
