import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";
import { fetchAllExams } from "@/lib/api";

const sections: SidebarSection[] = [
  { title: "Overview", links: [{ label: "Dashboard", href: "/college/dashboard" }] },
  {
    title: "Ops",
    links: [
      { label: "Students", href: "/college/students" },
      { label: "Results", href: "/college/results" },
      { label: "Exams", href: "/college/exams", badge: "Live" },
      { label: "Fees", href: "/college/fees" },
    ],
  },
];

export default async function CollegeExamsPage() {
  const exams = await fetchAllExams();

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="College" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
              <div>
                <p className="label">Exams</p>
                <h2 style={{ margin: "4px 0 6px" }}>Exam schedule</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>Plan halls, invigilators, and logistics</p>
              </div>
              <span className="pill info">Hall tickets open</span>
            </div>
          </FadeIn>

          <Card title="Schedule" description="Upcoming exams">
            <div className="table" style={{ marginTop: 10 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Date</th>
                    <th>Slot</th>
                    <th>Hall</th>
                  </tr>
                </thead>
                <tbody>
                  {exams.map((item) => (
                    <tr key={item.id}>
                      <td>{item.course ?? item.courseCode ?? "-"}</td>
                      <td>{item.date ?? "-"}</td>
                      <td>{item.slot ?? "-"}</td>
                      <td>{item.hall ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Actions" description="Exams ops">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Assign invigilators", "Generate seating", "Print hall tickets", "Notify faculty"].map((item) => (
                <span key={item} className="pill status">{item}</span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
export const dynamic = 'force-dynamic';
