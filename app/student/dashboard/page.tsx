"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface StudentDashboard {
  id: number;
  name: string;
  enrollmentNumber: string;
  course: string;
  semester: number;
  attendancePercentage: number;
  feesPaid: boolean;
}

export default function StudentDashboardPage() {
  const router = useRouter();
  const { studentId, isLoading } = useAuth();
  const [dashboard, setDashboard] = useState<StudentDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return; // Wait for auth to load

    if (!studentId) {
      setError("Not authenticated. Please login first.");
      router.push("/login");
      return;
    }

    const fetchDashboard = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/students/${studentId}/dashboard`);
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard");
        }
        const data = await response.json();
        setDashboard(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [studentId, isLoading, router]);

  if (isLoading || loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!dashboard) {
    return <div>No dashboard data available</div>;
  }

  return (
    <main>
      <section className="container">
        <div className="dashboard-card">
          <h1>Welcome, {dashboard.name}</h1>
          <div style={{ display: "grid", gap: 16 }}>
            <div>
              <p className="label">Enrollment Number</p>
              <p>{dashboard.enrollmentNumber}</p>
            </div>
            <div>
              <p className="label">Course</p>
              <p>{dashboard.course}</p>
            </div>
            <div>
              <p className="label">Semester</p>
              <p>{dashboard.semester}</p>
            </div>
            <div>
              <p className="label">Attendance</p>
              <p>{dashboard.attendancePercentage}%</p>
            </div>
            <div>
              <p className="label">Fees Status</p>
              <p>{dashboard.feesPaid ? "Paid" : "Pending"}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}