import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";

const sections: SidebarSection[] = [
  { title: "Overview", links: [{ label: "Dashboard", href: "/college/dashboard" }] },
  {
    title: "Ops",
    links: [
      { label: "Students", href: "/college/students" },
      { label: "Results", href: "/college/results", badge: "New" },
      { label: "Exams", href: "/college/exams" },
      { label: "Fees", href: "/college/fees" },
    ],
  },
];

const results = [
  { batch: "2026", semester: "Sem 5", published: "Feb 18", status: "Draft" },
  { batch: "2025", semester: "Sem 7", published: "Jan 20", status: "Published" },
  { batch: "2024", semester: "Sem 8", published: "Dec 12", status: "Archived" },
];

export default function CollegeResultsPage() {
  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="College" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
              <div>
                <p className="label">Results</p>
                <h2 style={{ margin: "4px 0 6px" }}>Publish & manage results</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>Control visibility and compliance</p>
              </div>
              <span className="pill warning">Pending approvals</span>
            </div>
          </FadeIn>

          <Card title="Result runs" description="Recent batches">
            <div className="table" style={{ marginTop: 10 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Batch</th>
                    <th>Semester</th>
                    <th>Published</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((row) => (
                    <tr key={`${row.batch}-${row.semester}`}>
                      <td>{row.batch}</td>
                      <td>{row.semester}</td>
                      <td>{row.published}</td>
                      <td>
                        <span className={`pill ${row.status === "Published" ? "success" : row.status === "Draft" ? "warning" : "status"}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Actions" description="Moderation">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Generate PDFs", "Sync to ERP", "Notify students", "Export CSV"].map((item) => (
                <span key={item} className="pill status">{item}</span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
