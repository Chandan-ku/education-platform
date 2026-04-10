export const dynamic = 'force-dynamic';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";
import { fetchCourses } from "@/lib/api";

export default async function CoursesLandingPage() {
  const courses = await fetchCourses();

  return (
    <main>
      <Navbar />
      <section className="container" style={{ padding: "42px 0", display: "grid", gap: 18 }}>
        <div className="section-title" style={{ justifyContent: "space-between" }}>
          <span className="badge-dot" />
          <h1 style={{ margin: 0 }}>Featured courses</h1>
          <span className="pill info">{courses.length} available</span>
        </div>
        <div className="card-grid">
          {courses.map((course) => (
            <FadeIn key={course.id}>
              <Card
                title={`${course.code} · ${course.title}`}
                description={`Credits: ${course.credits}`}
                action={<span className="pill status">Faculty: {course.faculty ?? "TBD"}</span>}
              >
                <p style={{ color: "var(--muted)", marginTop: 8 }}>
                  Designed to give you practical, industry-ready skills with real projects.
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <span className="pill info">Schedule: {course.schedule ?? "TBA"}</span>
                  <span className="pill success">Open</span>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
