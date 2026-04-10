"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  links?: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
  badge?: string;
  subdued?: boolean;
}

const defaultLinks: NavLink[] = [
  { label: "Courses", href: "/courses" },
  { label: "Student Portal", href: "/student/dashboard" },
  { label: "College Suite", href: "/college/dashboard" },
  { label: "Admin Console", href: "/admin/dashboard" },
];

export default function Navbar({
  links = defaultLinks,
  ctaLabel = "Sign in",
  ctaHref = "/login",
  badge = "Trusted by 120+ colleges",
  subdued = false,
}: NavbarProps) {
  const pathname = usePathname();
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="nav-brand">
          <span className="badge-dot" />
          <div>
            <div style={{ fontSize: 18 }}>EduSphere</div>
            <div style={{ color: "var(--muted)", fontSize: 12 }}>Academic OS</div>
          </div>
        </Link>

        {!subdued && (
          <div className="nav-links">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${active ? "active" : ""}`.trim()}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}

        <div className="nav-actions">
          {!subdued && (
            <span className="badge" style={{ display: "inline-flex", alignItems: "center" }}>
              <span className="badge-dot" /> {badge}
            </span>
          )}
          <div className="nav-cta">
            <Link href={ctaHref} className="btn primary sm">
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
