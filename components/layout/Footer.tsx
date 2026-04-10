export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="badge-dot" />
            <strong>EduSphere</strong>
          </div>
          <p style={{ margin: "6px 0 0", color: "var(--muted)", maxWidth: 360 }}>
            A unified, real-world academic platform for students, colleges, and admins.
          </p>
        </div>
        <div style={{ display: "flex", gap: 20, color: "var(--muted)" }}>
          <div>
            <div style={{ fontWeight: 700 }}>Product</div>
            <div>Student Portal</div>
            <div>College Suite</div>
            <div>Admin Console</div>
          </div>
          <div>
            <div style={{ fontWeight: 700 }}>Resources</div>
            <div>Docs</div>
            <div>Status</div>
            <div>Support</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
