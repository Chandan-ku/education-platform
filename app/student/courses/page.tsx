export const dynamic = 'force-dynamic';
import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";
import { fetchCourses } from "@/lib/api";

const sections: SidebarSection[] = [
  {
    title: "Overview",
    links: [
      { label: "Dashboard", href: "/student/dashboard" },
      { label: "Profile", href: "/student/profile" },
    ],
  },
  {
    title: "Academics",
    links: [
      { label: "Academics", href: "/student/academics" },
      { label: "Courses", href: "/student/courses", badge: "3" },
      { label: "Classes", href: "/student/classes" },
    ],
  },
  {
    title: "Finances",
    links: [{ label: "Fees", href: "/student/fees" }],
  },
];

export default async function CoursesPage() {
  let courses: Awaited<ReturnType<typeof fetchCourses>> = [];

  try {
    courses = await fetchCourses();
  } catch (error: unknown) {
    console.error("Failed to load courses:", error);
  }

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="Student" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div>
                <p className="label">Courses</p>
                <h2 style={{ margin: "4px 0 6px" }}>Enrolled courses</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>
                  Track sessions, credits, and instructors
                </p>
              </div>
              <span className="pill info">{courses?.length ?? 0} active</span>
            </div>
          </FadeIn>

          <div className="card-grid">
            {courses?.length ? (
              courses.map((course) => (
                <Card
                  key={course.id}
                  title={`${course.code} · ${course.title}`}
                  description={`Credits: ${course.credits}`}
                  action={<span className="pill status">Faculty: {course.faculty ?? "TBD"}</span>}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                    <span className="pill info">Schedule: {course.schedule ?? "To be announced"}</span>
                    <span className="pill success">Registered</span>
                  </div>
                </Card>
              ))
            ) : (
              <Card title="No courses found" description="Course data is currently unavailable." />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
