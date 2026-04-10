'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar, { SidebarSection } from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import FadeIn from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { collegeService } from '@/services/college.service';
import { CollegeApprovalDTO } from '@/types/api.types';

const sections: SidebarSection[] = [
  { title: 'Overview', links: [{ label: 'Dashboard', href: '/admin/dashboard' }] },
  {
    title: 'Control',
    links: [
      { label: 'Colleges', href: '/admin/colleges', badge: 'Approvals' },
      { label: 'Users', href: '/admin/users' },
      { label: 'Courses', href: '/admin/courses' },
      { label: 'Reports', href: '/admin/reports' },
    ],
  },
];

type CollegeAction = 'approve' | 'reject';

interface PendingAction {
  action: CollegeAction;
  college: CollegeApprovalDTO;
}

function messageFromError(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Something went wrong';
}

export default function AdminCollegesPage() {
  const { isChecking, isAdmin } = useAdminGuard();
  const [colleges, setColleges] = useState<CollegeApprovalDTO[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  const loadColleges = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const list = await collegeService.getAllForApproval(signal);
      setColleges(list);
    } catch (err: unknown) {
      setError(messageFromError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isChecking || !isAdmin) return;
    const controller = new AbortController();
    loadColleges(controller.signal);
    return () => controller.abort();
  }, [isChecking, isAdmin, loadColleges]);

  const pendingCount = useMemo(
    () => colleges.filter((college) => !college.approved).length,
    [colleges]
  );

  const onConfirmAction = async () => {
    if (!pendingAction) return;

    const previous = [...colleges];
    const updatedOptimistic = colleges.map((item) => {
      if (item.collegeId !== pendingAction.college.collegeId) return item;
      if (pendingAction.action === 'approve') return { ...item, approved: true };
      return { ...item, approved: false };
    });

    setColleges(updatedOptimistic);
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      if (pendingAction.action === 'approve') {
        await collegeService.approveCollege(pendingAction.college.collegeId);
        setSuccess(`Approved ${pendingAction.college.collegeName}`);
      } else {
        await collegeService.rejectCollege(pendingAction.college.collegeId);
        setSuccess(`Rejected ${pendingAction.college.collegeName}`);
      }
    } catch (err: unknown) {
      setColleges(previous);
      setError(messageFromError(err));
    } finally {
      setSubmitting(false);
      setPendingAction(null);
    }
  };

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
        <Sidebar sections={sections} title="Admin" subtitle="College governance" />

        <div style={{ padding: '0 12px', display: 'grid', gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <div>
                <p className="label">Colleges</p>
                <h2 style={{ margin: '4px 0 6px' }}>Approval management</h2>
                <p style={{ margin: 0, color: 'var(--muted)' }}>Review and approve registered colleges</p>
              </div>
              <span className="pill info">Pending: {pendingCount}</span>
            </div>
          </FadeIn>

          {error ? (
            <div className="card" role="alert" aria-live="assertive" style={{ color: '#b91c1c' }}>
              {error}
            </div>
          ) : null}
          {success ? (
            <div className="card" role="status" aria-live="polite" style={{ color: '#166534' }}>
              {success}
            </div>
          ) : null}

          <Card title="College approval queue" description="Source: /api/admin/colleges/approval/all">
            {loading ? (
              <div aria-live="polite">Loading colleges...</div>
            ) : (
              <div className="table" style={{ marginTop: 10 }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>City</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {colleges.length ? (
                      colleges.map((college) => (
                        <tr key={college.collegeId}>
                          <td>{college.collegeName}</td>
                          <td>{college.email}</td>
                          <td>{college.city ?? '-'}</td>
                          <td>
                            <span className={`pill ${college.approved ? 'success' : 'warning'}`}>
                              {college.approved ? 'Approved' : 'Pending'}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                              <Button
                                size="sm"
                                disabled={submitting || college.approved}
                                onClick={() => setPendingAction({ action: 'approve', college })}
                              >
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                disabled={submitting || college.approved}
                                onClick={() => setPendingAction({ action: 'reject', college })}
                              >
                                Reject
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5}>No colleges found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          <Modal
            open={Boolean(pendingAction)}
            title={pendingAction?.action === 'approve' ? 'Approve college' : 'Reject college'}
            description={`Are you sure you want to ${pendingAction?.action ?? 'update'} ${pendingAction?.college.collegeName ?? 'this college'}?`}
            onClose={() => {
              if (!submitting) setPendingAction(null);
            }}
            actions={
              <>
                <Button variant="ghost" onClick={() => setPendingAction(null)} disabled={submitting}>Cancel</Button>
                <Button onClick={onConfirmAction} disabled={submitting}>
                  {submitting ? 'Saving...' : 'Confirm'}
                </Button>
              </>
            }
          />
        </div>
      </div>
    </main>
  );
}
