import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";

const sections: SidebarSection[] = [
  { title: "Overview", links: [{ label: "Dashboard", href: "/college/dashboard", badge: "Live" }] },
  {
    title: "Ops",
    links: [
      { label: "Students", href: "/college/students" },
      { label: "Results", href: "/college/results" },
      { label: "Exams", href: "/college/exams" },
      { label: "Fees", href: "/college/fees" },
    ],
  },
];

const alerts = [
  { title: "Publish Mid-sem results", time: "Due Feb 18" },
  { title: "Fee window closes", time: "Feb 15" },
  { title: "Attendance audit", time: "Weekly" },
];

export default function CollegeDashboardPage() {
  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="College" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
              <div>
                <p className="label">College dashboard</p>
                <h2 style={{ margin: "4px 0 6px" }}>SVCE · Computer Science</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>1208 students · 42 faculty</p>
              </div>
              <span className="pill info">Realtime sync</span>
            </div>
          </FadeIn>

          <div className="stat-grid">
            {[{ label: "Active students", value: "1,208" }, { label: "Attendance", value: "91%" }, { label: "Avg GPA", value: "8.1" }, { label: "Fees collected", value: "₹2.4 Cr" }].map((item) => (
              <Card key={item.label} title={item.label}>
                <strong style={{ fontSize: 24 }}>{item.value}</strong>
                <p className="label" style={{ marginTop: 6 }}>Current</p>
              </Card>
            ))}
          </div>

          <Card title="Alerts" description="Upcoming actions">
            <div className="timeline">
              {alerts.map((a) => (
                <div key={a.title} className="timeline-item">
                  <span className="timeline-marker" />
                  <div>
                    <p style={{ margin: 0 }}>{a.title}</p>
                    <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Placements" description="Batch 2026" action={<span className="pill success">87% placed</span>}>
            <div className="progress" style={{ marginTop: 12 }}>
              <div className="bar" style={{ width: "87%" }} />
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
              {["SDE", "Data", "Product", "Core"].map((role) => (
                <span key={role} className="pill status">{role}</span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
