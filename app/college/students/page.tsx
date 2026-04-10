"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Sidebar, { SidebarSection } from "@/components/layout/Sidebar";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";

interface Student {
  id: number;
  name: string;
  program: string;
  semester: number;
  gpa: number;
  attendance: number;
}

const sections: SidebarSection[] = [
  { title: "Overview", links: [{ label: "Dashboard", href: "/college/dashboard" }] },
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

export default function CollegeStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch students", err);
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <Navbar subdued />
      <div className="page-shell container" style={{ padding: "28px 0" }}>
        <Sidebar sections={sections} title="College" />

        <div style={{ padding: "0 12px", display: "grid", gap: 16 }}>
          <FadeIn>
            <div className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p className="label">Students</p>
                <h2>All students</h2>
                <p style={{ color: "var(--muted)" }}>
                  Manage enrolments, attendance, and academics
                </p>
              </div>
              <span className="pill info">{students.length} active</span>
            </div>
          </FadeIn>

          <Card title="Students list">
            {loading ? (
              <p>Loading students…</p>
            ) : students.length === 0 ? (
              <p>No students found</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Program</th>
                    <th>Semester</th>
                    <th>GPA</th>
                    <th>Attendance</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.program}</td>
                      <td>{s.semester}</td>
                      <td>{s.gpa}</td>
                      <td>{s.attendance}%</td>
                      <td>
                        <Link href={`/college/students/${s.id}`} className="nav-link">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>
        </div>
      </div>
    </main>
  );
}
