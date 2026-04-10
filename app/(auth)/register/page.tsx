"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Button from "@/components/ui/Button";
import { registerUser } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      const res = await registerUser({ username, email, password });
      setMessage(res.message ?? "Account created successfully");
      router.push("/");
    } catch (err) {
      const reason = err instanceof Error ? err.message : "Registration failed";
      setError(reason);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <Navbar subdued ctaLabel="Sign in" ctaHref="/login" />
      <section className="container section-spacing">
        <div className="auth-grid">
          <div className="card" style={{ display: "grid", gap: 24 }}>
            <div style={{ display: "grid", gap: 8 }}>
              <span className="pill" style={{ width: "fit-content" }}>
                <span className="badge-dot" /> Campus onboarding
              </span>
              <h2 style={{ margin: 0 }}>Create your EduSphere account</h2>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                Join your college workspace to access semester schedules, fee invoices, and academic records.
              </p>
            </div>
            <form onSubmit={onSubmit} className="form-stack">
              <div>
                <label className="label">Username</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="label">Email</label>
                <input
                  className="input"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="label">Password</label>
                <input
                  className="input"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
                <Link href="/login" className="nav-link">Already registered?</Link>
                <Button type="submit" disabled={loading}>
                  {loading ? "Creating..." : "Create account"}
                </Button>
              </div>
            </form>
            {(error || message) && (
              <div className={`pill ${error ? "danger" : "success"}`} style={{ width: "fit-content" }}>
                {error ?? message}
              </div>
            )}
            <p style={{ color: "var(--muted)", margin: 0 }}>
              By continuing you agree to our code of conduct and privacy terms.
            </p>
          </div>

          <div className="card" style={{ display: "grid", gap: 16 }}>
            <div>
              <p className="label" style={{ margin: 0 }}>Getting started</p>
              <h3 style={{ margin: "8px 0 0" }}>Your college will approve access in minutes</h3>
              <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
                Use your official college email to match records and sync your department profile.
              </p>
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              <div className="stat-chip">
                <span className="badge-dot" /> Auto-link to admission and fee records
              </div>
              <div className="stat-chip">
                <span className="badge-dot" /> Receive verified hall ticket updates
              </div>
              <div className="stat-chip">
                <span className="badge-dot" /> Track placement readiness milestones
              </div>
            </div>
            <div>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                Need assistance? Contact <strong>registrar@edusphere.edu</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
