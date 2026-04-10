import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";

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
      { label: "Courses", href: "/student/courses" },
      { label: "Classes", href: "/student/classes" },
    ],
  },
  {
    title: "Finances",
    links: [{ label: "Fees", href: "/student/fees" }],
  },
];

const pages = [
  {
    title: "Dashboard",
    description: "Student summary, CGPA, and fee overview.",
    href: "/student/dashboard",
  },
  {
    title: "Academics",
    description: "Marks, semesters, and result details.",
    href: "/student/academics",
  },
  {
    title: "Classes",
    description: "Enrollment and class/course management.",
    href: "/student/classes",
  },
  {
    title: "Courses",
    description: "Browse active courses and schedule details.",
    href: "/student/courses",
  },
  {
    title: "Fees",
    description: "Fee status, payment, and transaction updates.",
    href: "/student/fees",
  },
  {
    title: "Profile",
    description: "Personal and academic profile details.",
    href: "/student/profile",
  },
];

export default function StudentIndexPage() {
  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="Student" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card">
              <p className="label">Student Portal</p>
              <h2 style={{ margin: "4px 0 6px" }}>All student pages</h2>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                Open any section below.
              </p>
            </div>
          </FadeIn>

          <div className="card-grid">
            {pages.map((page) => (
              <Card
                key={page.href}
                title={page.title}
                description={page.description}
                action={
                  <Link href={page.href} className="btn ghost sm">
                    Open
                  </Link>
                }
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
