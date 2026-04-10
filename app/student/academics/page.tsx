import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";
import { fetchMarks, fetchResults, fetchSemesters, fetchStudent } from "@/lib/api";

const sidebarSections: SidebarSection[] = [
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
      { label: "Academics", href: "/student/academics", badge: "GPA" },
      { label: "Courses", href: "/student/courses" },
      { label: "Classes", href: "/student/classes" },
    ],
  },
  {
    title: "Finances",
    links: [{ label: "Fees", href: "/student/fees" }],
  },
];

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function AcademicsPage({ searchParams }: PageProps) {
  const rawStudentId = (searchParams?.studentId as string | undefined) ?? process.env.NEXT_PUBLIC_STUDENT_ID;
  const studentId = Number(rawStudentId);
  const hasStudentId = Number.isFinite(studentId) && studentId > 0;

  let student: Awaited<ReturnType<typeof fetchStudent>> = null;
  let semesters: Awaited<ReturnType<typeof fetchSemesters>> = [];
  let marks: Awaited<ReturnType<typeof fetchMarks>> = [];
  let results: Awaited<ReturnType<typeof fetchResults>> = [];

  if (hasStudentId) {
    try {
      [student, semesters, marks, results] = await Promise.all([
        fetchStudent(studentId),
        fetchSemesters(studentId),
        fetchMarks(studentId, 5),
        fetchResults(studentId),
      ]);
    } catch (error: unknown) {
      console.error("Failed to load academics page:", error);
    }
  }

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sidebarSections} title="Student" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
              <div>
                <p className="label">Academics</p>
                <h2 style={{ margin: "4px 0 6px" }}>{student?.name ?? "Student"}</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>
                  Semester 5 · CGPA {results?.[0]?.gpa ?? "N/A"}
                </p>
              </div>
              <div className="chips">
                {semesters?.length ? (
                  semesters.map((semester) => (
                    <span key={semester.id} className="chip">
                      {semester.label}
                    </span>
                  ))
                ) : (
                  <span className="chip">No semesters</span>
                )}
              </div>
            </div>
          </FadeIn>

          {!hasStudentId && (
            <div className="card" role="alert" style={{ color: "#b91c1c" }}>
              studentId missing. Set `NEXT_PUBLIC_STUDENT_ID` or pass `?studentId=`.
            </div>
          )}

          <Card title="Marks" description="Semester 5" action={<span className="pill info">Synced</span>}>
            <div className="table" style={{ marginTop: 10 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Score</th>
                    <th>Max</th>
                  </tr>
                </thead>
                <tbody>
                  {marks?.length ? (
                    marks.map((row) => (
                      <tr key={row.subject}>
                        <td>{row.subject}</td>
                        <td>{row.score}</td>
                        <td>{row.max}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3}>No marks available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Results" description="Recent semesters">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {results?.length ? (
                results.map((result) => (
                  <div key={result.semester} className="stat" style={{ minWidth: 200 }}>
                    <p className="label" style={{ marginBottom: 4 }}>{result.semester}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <strong style={{ fontSize: 22 }}>GPA {result.gpa}</strong>
                      <span className={`pill ${result.status === "Pass" ? "success" : "warning"}`}>
                        {result.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <span className="pill warning">No results found</span>
              )}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
export const dynamic = 'force-dynamic';
