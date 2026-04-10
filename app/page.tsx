import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="container section-spacing">
        <div className="hero hero-gradient">
          <div style={{ display: "grid", gap: 16 }}>
            <FadeIn delay={60}>
              <span className="pill" style={{ width: "fit-content" }}>
                <span className="badge-dot" /> Unified college ERP
              </span>
            </FadeIn>
            <FadeIn delay={120}>
              <h1>Run admissions, academics, and finance from one trusted campus platform.</h1>
            </FadeIn>
            <FadeIn delay={180}>
              <p>
                EduSphere keeps students, faculty, and administrators aligned with live grades,
                fee visibility, attendance, and compliance tracking across every department.
              </p>
            </FadeIn>
            <FadeIn delay={240}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <Link href="/(auth)/register" className="btn primary">
                  Request campus access
                </Link>
                <Link href="/student" className="btn secondary">
                  View student portal
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={300}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <div className="stat-chip">
                  <span className="badge-dot" /> 132 partner colleges
                </div>
                <div className="stat-chip">
                  <span className="badge-dot" /> NAAC aligned reporting
                </div>
                <div className="stat-chip">
                  <span className="badge-dot" /> 99.9% service uptime
                </div>
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={200}>
            <Card
              title="Campus snapshot"
              description="Live metrics across the academic year"
              action={<span className="pill info">Today</span>}
            >
              <div className="stat-grid" style={{ marginTop: 16 }}>
                {[
                  { label: "Avg GPA", value: "8.4", trend: "+0.3" },
                  { label: "Attendance", value: "93%", trend: "+2%" },
                  { label: "Fees collected", value: "₹1.2 Cr", trend: "+12%" },
                  { label: "Placements", value: "87%", trend: "+6%" },
                ].map((item) => (
                  <div key={item.label} className="stat">
                    <p className="label" style={{ marginBottom: 8 }}>{item.label}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <strong style={{ fontSize: 22 }}>{item.value}</strong>
                      <span className="pill success">{item.trend}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="timeline" style={{ marginTop: 16 }}>
                {["Fee payment window closes", "Mid-sem results release", "Industry visit week"].map((item, idx) => (
                  <div key={item} className="timeline-item">
                    <span className="timeline-marker" />
                    <div>
                      <p style={{ margin: 0, fontWeight: 700 }}>{item}</p>
                      <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>
                        {idx === 0 ? "Feb 12" : idx === 1 ? "Feb 18" : "Mar 2"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </FadeIn>
        </div>
      </section>

      <section className="container section-spacing">
        <div className="section-title" style={{ marginBottom: 16 }}>
          <span className="badge-dot" /> Built for every role
        </div>
        <div className="feature-grid">
          {[
            {
              title: "Students",
              desc: "Track grades, attendance, placements, and fee schedules in one secure portal.",
              cta: "Open student view",
              href: "/student",
            },
            {
              title: "Colleges",
              desc: "Manage exams, publish results, and coordinate departments with unified analytics.",
              cta: "Open college view",
              href: "/college",
            },
            {
              title: "Admins",
              desc: "Oversee campuses, users, compliance, and payment systems at scale.",
              cta: "Open admin view",
              href: "/admin",
            },
          ].map((item) => (
            <Card
              key={item.title}
              title={item.title}
              description={item.desc}
              action={
                <Link className="btn ghost sm" href={item.href}>
                  {item.cta}
                </Link>
              }
            >
              <div className="progress" style={{ marginTop: 16 }}>
                <div className="bar" style={{ width: "78%" }} />
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
