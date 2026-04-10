import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";
import { fetchStudent } from "@/lib/api";

const sections: SidebarSection[] = [
  {
    title: "Overview",
    links: [
      { label: "Dashboard", href: "/student/dashboard" },
      { label: "Profile", href: "/student/profile", badge: "You" },
    ],
  },
  {
    title: "Academics",
    links: [
      { label: "Academics", href: "/student/academics" },
      { label: "Courses", href: "/student/courses" },
      { label: "Classes", href: "/student/classes" },
    ],
  },
  {
    title: "Finances",
    links: [{ label: "Fees", href: "/student/fees" }],
  },
];

export default async function ProfilePage() {
  let student: Awaited<ReturnType<typeof fetchStudent>> = null;

  try {
    student = await fetchStudent(101);
  } catch (error: unknown) {
    console.error("Failed to load profile:", error);
  }

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="Student" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <img
                src={student?.avatar ?? "https://i.pravatar.cc/120?img=12"}
                alt={student?.name ?? "Student avatar"}
                style={{ width: 90, height: 90, borderRadius: 18, border: "2px solid var(--border)" }}
              />
              <div style={{ flex: 1 }}>
                <p className="label">Profile</p>
                <h2 style={{ margin: "4px 0 6px" }}>{student?.name ?? "Student"}</h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>{student?.email ?? "N/A"}</p>
                <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
                  <span className="pill info">{student?.program ?? "N/A"}</span>
                  <span className="pill success">Semester {student?.semester ?? "N/A"}</span>
                  <span className="pill status">ID: {student?.id ?? "N/A"}</span>
                </div>
              </div>
              <div className="badge">KYC Verified</div>
            </div>
          </FadeIn>

          <div className="grid-2">
            <Card title="Contact" description="Campus & personal">
              <div className="chips">
                <span className="chip">Phone: +91 98765 43210</span>
                <span className="chip">Guardian: +91 99887 77665</span>
                <span className="chip">Address: Pune, MH</span>
              </div>
            </Card>
            <Card title="Academic details" description="Programme details">
              <div className="chips">
                <span className="chip">Roll: CS-21-045</span>
                <span className="chip">Section: B</span>
                <span className="chip">Advisor: Dr. Mehta</span>
                <span className="chip">Scholarship: Merit (25%)</span>
              </div>
            </Card>
          </div>

          <Card title="Documents" description="Uploaded & status">
            <div className="table" style={{ marginTop: 10 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>Status</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {[{ doc: "Aadhaar", status: "Verified", date: "Jan 12" }, { doc: "10th Marksheet", status: "Verified", date: "Jan 10" }, { doc: "Bonafide", status: "Pending", date: "Jan 20" }].map((row) => (
                    <tr key={row.doc}>
                      <td>{row.doc}</td>
                      <td>
                        <span className={`pill ${row.status === "Verified" ? "success" : "warning"}`}>
                          {row.status}
                        </span>
                      </td>
                      <td style={{ color: "var(--muted)" }}>{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
export const dynamic = 'force-dynamic';
