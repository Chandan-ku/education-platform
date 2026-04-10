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
      { label: "Results", href: "/college/results" },
      { label: "Exams", href: "/college/exams" },
      { label: "Fees", href: "/college/fees", badge: "Finance" },
    ],
  },
];

const fees = [
  { batch: "2026", collected: "₹1.2 Cr", due: "₹18 L", status: "Open" },
  { batch: "2025", collected: "₹1.4 Cr", due: "₹9 L", status: "Closing" },
  { batch: "2024", collected: "₹1.1 Cr", due: "₹2 L", status: "Settled" },
];

export default function CollegeFeesPage() {
  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="College" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
              <div>
                <p className="label">Fees</p>
                <h2 style={{ margin: "4px 0 6px" }}>Collections & dues</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>Monitor payment windows by batch</p>
              </div>
              <span className="pill warning">Window closing</span>
            </div>
          </FadeIn>

          <Card title="Batch summary" description="Fees by cohort">
            <div className="table" style={{ marginTop: 10 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Batch</th>
                    <th>Collected</th>
                    <th>Due</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((row) => (
                    <tr key={row.batch}>
                      <td>{row.batch}</td>
                      <td>{row.collected}</td>
                      <td>{row.due}</td>
                      <td>
                        <span className={`pill ${row.status === "Settled" ? "success" : row.status === "Closing" ? "warning" : "status"}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Actions" description="Reconciliation">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Sync to finance", "Export UTRs", "Send reminders", "Lock halltickets"].map((item) => (
                <span key={item} className="pill status">{item}</span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
