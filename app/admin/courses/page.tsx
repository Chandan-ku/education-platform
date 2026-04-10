'use client';

export const dynamic = 'force-dynamic';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar, { SidebarSection } from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import FadeIn from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { adminService } from '@/services/admin.service';
import { courseService } from '@/services/course.service';
import { Course } from '@/types/api.types';

const sections: SidebarSection[] = [
  { title: 'Overview', links: [{ label: 'Dashboard', href: '/admin/dashboard' }] },
  {
    title: 'Control',
    links: [
      { label: 'Colleges', href: '/admin/colleges' },
      { label: 'Users', href: '/admin/users' },
      { label: 'Courses', href: '/admin/courses', badge: 'Catalogue' },
      { label: 'Reports', href: '/admin/reports' },
    ],
  },
];

interface CourseFormState {
  title: string;
  description: string;
  price: string;
  durationInWeeks: string;
  jobGuaranteed: boolean;
}

const emptyForm: CourseFormState = {
  title: '',
  description: '',
  price: '',
  durationInWeeks: '',
  jobGuaranteed: false,
};

function toMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Operation failed';
}

function parseCoursePayload(form: CourseFormState): Omit<Course, 'id'> {
  const priceValue = form.price.trim() ? Number(form.price) : undefined;
  const durationValue = form.durationInWeeks.trim() ? Number(form.durationInWeeks) : undefined;

  return {
    title: form.title.trim(),
    description: form.description.trim() || undefined,
    price: Number.isFinite(priceValue) ? priceValue : undefined,
    durationInWeeks: Number.isFinite(durationValue) ? durationValue : undefined,
    jobGuaranteed: form.jobGuaranteed,
  };
}

export default function AdminCoursesPage() {
  const { isChecking, isAdmin } = useAdminGuard();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [deletingCourse, setDeletingCourse] = useState<Course | null>(null);
  const [form, setForm] = useState<CourseFormState>(emptyForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const loadCourses = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const list = await adminService.getCourses(signal);
      setCourses(list);
    } catch (err: unknown) {
      setError(toMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isChecking || !isAdmin) return;
    const controller = new AbortController();
    loadCourses(controller.signal);
    return () => controller.abort();
  }, [isChecking, isAdmin, loadCourses]);

  const activeModal = useMemo(() => {
    if (isCreateOpen) return 'create';
    if (editingCourse) return 'edit';
    if (deletingCourse) return 'delete';
    return null;
  }, [deletingCourse, editingCourse, isCreateOpen]);

  const resetFormState = () => {
    setForm(emptyForm);
    setFormErrors({});
  };

  const openCreate = () => {
    resetFormState();
    setIsCreateOpen(true);
  };

  const openEdit = (course: Course) => {
    setForm({
      title: course.title ?? '',
      description: course.description ?? '',
      price: typeof course.price === 'number' ? String(course.price) : '',
      durationInWeeks: typeof course.durationInWeeks === 'number' ? String(course.durationInWeeks) : '',
      jobGuaranteed: Boolean(course.jobGuaranteed),
    });
    setFormErrors({});
    setEditingCourse(course);
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.title.trim()) {
      errors.title = 'Title is required';
    }
    if (form.price.trim() && Number.isNaN(Number(form.price))) {
      errors.price = 'Price must be a valid number';
    }
    if (form.durationInWeeks.trim() && Number.isNaN(Number(form.durationInWeeks))) {
      errors.durationInWeeks = 'Duration must be a valid number';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const submitCreate = async () => {
    if (!validate()) return;
    try {
      setSubmitting(true);
      setError(null);
      setSuccess(null);
      const created = await courseService.create(parseCoursePayload(form));
      setCourses((prev) => [created, ...prev]);
      setSuccess('Course created successfully');
      setIsCreateOpen(false);
      resetFormState();
    } catch (err: unknown) {
      setError(toMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const submitEdit = async () => {
    if (!editingCourse) return;
    if (!validate()) return;
    try {
      setSubmitting(true);
      setError(null);
      setSuccess(null);
      const updated = await courseService.update(editingCourse.id, parseCoursePayload(form));
      setCourses((prev) => prev.map((course) => (course.id === editingCourse.id ? updated : course)));
      setSuccess('Course updated successfully');
      setEditingCourse(null);
      resetFormState();
    } catch (err: unknown) {
      setError(toMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const submitDelete = async () => {
    if (!deletingCourse) return;
    try {
      setSubmitting(true);
      setError(null);
      setSuccess(null);
      await courseService.delete(deletingCourse.id);
      setCourses((prev) => prev.filter((course) => course.id !== deletingCourse.id));
      setSuccess('Course deleted successfully');
      setDeletingCourse(null);
    } catch (err: unknown) {
      setError(toMessage(err));
    } finally {
      setSubmitting(false);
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
        <Sidebar sections={sections} title="Admin" subtitle="Course governance" />

        <div style={{ padding: '0 12px', display: 'grid', gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <div>
                <p className="label">Courses</p>
                <h2 style={{ margin: '4px 0 6px' }}>Course catalog management</h2>
                <p style={{ margin: 0, color: 'var(--muted)' }}>Create, update, and retire platform courses</p>
              </div>
              <Button onClick={openCreate} disabled={submitting}>Add course</Button>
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

          <Card title="Approved courses" description="Source: /api/admin/courses">
            {loading ? (
              <div aria-live="polite">Loading courses...</div>
            ) : (
              <div className="table" style={{ marginTop: 10 }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Price</th>
                      <th>Duration</th>
                      <th>Job Guarantee</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.length ? (
                      courses.map((course) => (
                        <tr key={course.id}>
                          <td>{course.title}</td>
                          <td>{typeof course.price === 'number' ? course.price : '-'}</td>
                          <td>{typeof course.durationInWeeks === 'number' ? `${course.durationInWeeks} weeks` : '-'}</td>
                          <td>
                            <span className={`pill ${course.jobGuaranteed ? 'success' : 'warning'}`}>
                              {course.jobGuaranteed ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <Button size="sm" onClick={() => openEdit(course)} disabled={submitting}>Edit</Button>
                              <Button size="sm" variant="secondary" onClick={() => setDeletingCourse(course)} disabled={submitting}>
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5}>No courses available.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          <Modal
            open={activeModal === 'create' || activeModal === 'edit'}
            title={activeModal === 'create' ? 'Create course' : 'Edit course'}
            description="Fields map directly to backend Course DTO."
            onClose={() => {
              if (submitting) return;
              setIsCreateOpen(false);
              setEditingCourse(null);
            }}
            actions={
              <>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setIsCreateOpen(false);
                    setEditingCourse(null);
                  }}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button onClick={activeModal === 'create' ? submitCreate : submitEdit} disabled={submitting}>
                  {submitting ? 'Saving...' : 'Save'}
                </Button>
              </>
            }
          >
            <div style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="label" htmlFor="course-title">Title</label>
                <input
                  id="course-title"
                  className="input"
                  value={form.title}
                  onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                />
                {formErrors.title ? <p style={{ color: '#b91c1c' }}>{formErrors.title}</p> : null}
              </div>
              <div>
                <label className="label" htmlFor="course-description">Description</label>
                <textarea
                  id="course-description"
                  className="textarea"
                  value={form.description}
                  onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                />
              </div>
              <div className="form-grid">
                <div>
                  <label className="label" htmlFor="course-price">Price</label>
                  <input
                    id="course-price"
                    className="input"
                    value={form.price}
                    onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))}
                  />
                  {formErrors.price ? <p style={{ color: '#b91c1c' }}>{formErrors.price}</p> : null}
                </div>
                <div>
                  <label className="label" htmlFor="course-duration">Duration (weeks)</label>
                  <input
                    id="course-duration"
                    className="input"
                    value={form.durationInWeeks}
                    onChange={(event) => setForm((prev) => ({ ...prev, durationInWeeks: event.target.value }))}
                  />
                  {formErrors.durationInWeeks ? <p style={{ color: '#b91c1c' }}>{formErrors.durationInWeeks}</p> : null}
                </div>
              </div>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  type="checkbox"
                  checked={form.jobGuaranteed}
                  onChange={(event) => setForm((prev) => ({ ...prev, jobGuaranteed: event.target.checked }))}
                />
                <span>Job guaranteed</span>
              </label>
            </div>
          </Modal>

          <Modal
            open={Boolean(deletingCourse)}
            title="Delete course"
            description={`Delete ${deletingCourse?.title ?? 'this course'} from catalog?`}
            onClose={() => {
              if (!submitting) setDeletingCourse(null);
            }}
            actions={
              <>
                <Button variant="ghost" onClick={() => setDeletingCourse(null)} disabled={submitting}>Cancel</Button>
                <Button variant="secondary" onClick={submitDelete} disabled={submitting}>
                  {submitting ? 'Deleting...' : 'Delete'}
                </Button>
              </>
            }
          />
        </div>
      </div>
    </main>
  );
}
