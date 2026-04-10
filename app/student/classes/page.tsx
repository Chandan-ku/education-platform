'use client';
export const dynamic = 'force-dynamic';
import { useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar, { SidebarSection } from '@/components/layout/Sidebar';
import Card from '@/components/ui/Card';
import FadeIn from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';
import { Course, EnrollmentRequest } from '@/types/api.types';
import { courseService } from '@/services/course.service';
import { enrollmentService } from '@/services/enrollment.service';
import { useAuth } from '@/hooks/useAuth';

interface EnrollmentFormState {
  courseId: number | null;
}

const sections: SidebarSection[] = [
  {
    title: 'Overview',
    links: [
      { label: 'Dashboard', href: '/student/dashboard' },
      { label: 'Profile', href: '/student/profile' },
    ],
  },
  {
    title: 'Academics',
    links: [
      { label: 'Academics', href: '/student/academics' },
      { label: 'Courses', href: '/student/courses' },
      { label: 'Classes', href: '/student/classes', badge: 'Live' },
    ],
  },
  {
    title: 'Finances',
    links: [{ label: 'Fees', href: '/student/fees' }],
  },
];

function extractErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return 'An error occurred';
}

export default function ClassesPage() {
  const { studentId, isLoading } = useAuth();

  const [availableCourses, setAvailableCourses] = useState<Course[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [search, setSearch] = useState<string>('');
  const [formData, setFormData] = useState<EnrollmentFormState>({
    courseId: null,
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const filteredAvailableCourses = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    if (!normalized) {
      return availableCourses;
    }

    return availableCourses.filter((course) => {
      const title = course?.title?.toLowerCase() ?? '';
      const description = course?.description?.toLowerCase() ?? '';
      return title.includes(normalized) || description.includes(normalized);
    });
  }, [availableCourses, search]);

  const loadData = async (activeStudentId: number, signal: AbortSignal): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const [allCourses, myCourses] = await Promise.all([
        courseService.getAll(signal),
        enrollmentService.getStudentCourses(activeStudentId, signal),
      ]);

      setAvailableCourses(allCourses);
      setEnrolledCourses(myCourses);
    } catch (err: unknown) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!studentId) {
      setError('Student ID not found. Please log in again.');
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    loadData(studentId, controller.signal);

    return () => {
      controller.abort();
    };
  }, [studentId, isLoading]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.courseId) {
      newErrors.courseId = 'Please select a course.';
    }

    if (formData.courseId && enrolledCourses.some((course) => course?.id === formData.courseId)) {
      newErrors.courseId = 'You are already enrolled in this course.';
    }

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEnrollSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setSuccessMessage(null);
    setError(null);

    if (!studentId) {
      setError('Student ID is required for enrollment.');
      return;
    }

    if (!validateForm()) {
      return;
    }

    const payload: EnrollmentRequest = {
      studentId,
      courseId: formData.courseId ?? 0,
    };

    try {
      setSubmitting(true);
      const response = await enrollmentService.enrollStudent(payload);
      const enrolledCourse = availableCourses.find((course) => course?.id === response?.courseId);
      const updatedList = enrolledCourse
        ? [...enrolledCourses, enrolledCourse]
        : enrolledCourses;

      setEnrolledCourses(updatedList);
      setSuccessMessage('Enrollment successful.');
      setFormData({ courseId: null });
      setFormErrors({});
    } catch (err: unknown) {
      setError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDropCourse = async (courseId: number): Promise<void> => {
    if (!studentId) {
      setError('Student ID is required to drop a course.');
      return;
    }

    if (!courseId) {
      setError('Invalid course selected for drop.');
      return;
    }

    const confirmed = window.confirm('Are you sure you want to drop this course?');
    if (!confirmed) {
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      await enrollmentService.dropCourse({ studentId, courseId });
      const updatedCourses = enrolledCourses.filter((course) => course?.id !== courseId);
      setEnrolledCourses(updatedCourses);
      setSuccessMessage('Course dropped successfully.');
    } catch (err: unknown) {
      setError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main>
        <Navbar subdued />
        <div className="container" style={{ padding: '28px 0' }} aria-live="polite">
          <div className="card">Loading classes...</div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: '28px 0' }}>
        <Sidebar sections={sections} title="Student" />

        <div style={{ padding: '0 12px', display: 'grid', gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <p className="label">Classes</p>
                <h2 style={{ margin: '4px 0 6px' }}>Enrollment management</h2>
                <p style={{ margin: 0, color: 'var(--muted)' }}>
                  Enroll in new courses and manage current classes.
                </p>
              </div>
              <span className="pill info">Enrolled: {enrolledCourses?.length ?? 0}</span>
            </div>
          </FadeIn>

          {error ? (
            <div className="card" role="alert" aria-live="assertive" style={{ color: '#b91c1c' }}>
              {error ?? 'An error occurred'}
            </div>
          ) : null}

          {successMessage ? (
            <div className="card" role="status" aria-live="polite" style={{ color: '#166534' }}>
              {successMessage ?? 'Operation successful'}
            </div>
          ) : null}

          <Card title="Enroll in a course" description="Select a course and submit enrollment">
            <form onSubmit={handleEnrollSubmit} style={{ display: 'grid', gap: 12, marginTop: 10 }} noValidate>
              <div>
                <label htmlFor="courseId" className="label">Course</label>
                <select
                  id="courseId"
                  className="select"
                  value={formData.courseId ?? ''}
                  onChange={(event: React.ChangeEvent<HTMLSelectElement>) => {
                    const value = event.target.value;
                    setFormData({ courseId: value ? Number(value) : null });
                  }}
                  aria-invalid={Boolean(formErrors.courseId)}
                  aria-describedby={formErrors.courseId ? 'courseId-error' : undefined}
                >
                  <option value="">Choose a course</option>
                  {availableCourses?.map((course) => (
                    <option key={course?.id} value={course?.id}>
                      {course?.title ?? 'Untitled Course'}
                    </option>
                  ))}
                </select>
                {formErrors.courseId ? (
                  <p id="courseId-error" style={{ color: '#b91c1c', marginTop: 6 }}>
                    {formErrors.courseId}
                  </p>
                ) : null}
              </div>

              <Button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Enroll'}
              </Button>
            </form>
          </Card>

          <Card title="Available courses" description="Search and view all courses">
            <div style={{ display: 'grid', gap: 12, marginTop: 10 }}>
              <div>
                <label htmlFor="course-search" className="label">Search</label>
                <input
                  id="course-search"
                  type="text"
                  className="input"
                  value={search}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)}
                  placeholder="Search by title or description"
                />
              </div>

              <div className="table">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Price</th>
                      <th>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAvailableCourses?.length ? (
                      filteredAvailableCourses.map((course) => (
                        <tr key={course?.id}>
                          <td>{course?.title ?? 'N/A'}</td>
                          <td>{course?.description ?? 'N/A'}</td>
                          <td>{course?.price ?? 'N/A'}</td>
                          <td>{course?.durationInWeeks ?? 'N/A'} weeks</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4}>No courses found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          <Card title="My enrolled classes" description="Active course list">
            <div className="table" style={{ marginTop: 10 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {enrolledCourses?.length ? (
                    enrolledCourses.map((course) => (
                      <tr key={course?.id}>
                        <td>{course?.title ?? 'N/A'}</td>
                        <td>{course?.description ?? 'N/A'}</td>
                        <td>
                          <Button
                            type="button"
                            disabled={submitting || !course?.id}
                            onClick={() => {
                              const selectedCourseId = course?.id;
                              if (selectedCourseId) {
                                handleDropCourse(selectedCourseId);
                              }
                            }}
                            aria-label={`Drop ${course?.title ?? 'course'}`}
                          >
                            {submitting ? 'Please wait...' : 'Drop'}
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3}>No enrolled classes available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
