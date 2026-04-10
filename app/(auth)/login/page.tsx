"use client";

import React, { FormEvent, useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import { loginUser } from '@/lib/api';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const res = await loginUser({ usernameOrEmail, password });
      setMessage(res.message ?? 'Signed in successfully');

      const requestedRedirect = searchParams.get('redirect') || '';
      const roleFromResponse = (res.role || '').trim();
      const roleFromStorage = typeof window !== 'undefined' ? localStorage.getItem('role')?.trim() || '' : '';
      const normalizedRole = (roleFromResponse || roleFromStorage).toUpperCase().replace(/^ROLE_/, '');
      const roleDefaultPath = normalizedRole === 'ADMIN' ? '/admin/dashboard' :
        normalizedRole === 'COLLEGE' ? '/college/dashboard' : '/student/dashboard';
      const targetPath = requestedRedirect.startsWith('/') ? requestedRedirect : roleDefaultPath;

      router.push(targetPath);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Sign-in failed';
      setError(reason);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="container section-spacing">
        <div className="auth-grid">
          <div className="card" style={{ display: "grid", gap: 24 }}>
            <div style={{ display: "grid", gap: 8 }}>
              <span className="pill" style={{ width: "fit-content" }}>
                <span className="badge-dot" /> Secure student access
              </span>
              <h2 style={{ margin: 0 }}>Sign in to your campus workspace</h2>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                Use your registered email or college ID to access attendance, results, and fee receipts.
              </p>
            </div>
            <form onSubmit={onSubmit} className="form-stack">
              <div>
                <label className="label">Email or username</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Enter your email or roll number"
                  value={usernameOrEmail}
                  onChange={(e) => setUsernameOrEmail(e.target.value)}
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
                <Link href="/" className="nav-link">
                  Back to home
                </Link>
                <Button type="submit" disabled={loading}>
                  {loading ? "Signing in..." : "Sign in"}
                </Button>
              </div>
            </form>
            {error || message ? (
              <div className={`pill ${error ? "danger" : "info"}`} style={{ width: "fit-content" }}>
                {error || message}
              </div>
            ) : null}
            <p style={{ color: "var(--muted)", margin: 0 }}>
              New here? <Link className="nav-link" href="/register">Create an account</Link>
            </p>
          </div>

          <div className="card" style={{ display: "grid", gap: 16 }}>
            <div>
              <p className="label" style={{ margin: 0 }}>Campus access</p>
              <h3 style={{ margin: "8px 0 0" }}>Everything your college issues in one place</h3>
              <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>
                Check notices, download fee receipts, and stay on top of semester requirements.
              </p>
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              <div className="stat-chip">
                <span className="badge-dot" /> 24×7 access to grades & attendance
              </div>
              <div className="stat-chip">
                <span className="badge-dot" /> One-click fee payment history
              </div>
              <div className="stat-chip">
                <span className="badge-dot" /> Announcements from the registrar
              </div>
            </div>
            <div>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                Need help? Email <strong>itdesk@edusphere.edu</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function LoginPage() {
  return (
    <main>
      <Navbar subdued ctaLabel="Create account" ctaHref="/register" />
      <Suspense fallback={<div style={{ padding: "2rem", textAlign: "center", color: "var(--muted)" }}>Loading login form...</div>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
