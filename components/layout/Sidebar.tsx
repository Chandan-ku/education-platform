"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type SidebarSection = {
  title: string;
  links: { label: string; href: string; badge?: string }[];
};

interface SidebarProps {
  sections: SidebarSection[];
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
}

export default function Sidebar({
  sections,
  title = "Navigation",
  subtitle = "Academic workspace",
  footer,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="badge-dot" />
          <div>
            <div className="sidebar-title">{title}</div>
            <div className="sidebar-subtitle">{subtitle}</div>
          </div>
        </div>
      </div>

      {sections.map((section) => (
        <div key={section.title} className="section">
          <div className="section-title">{section.title}</div>
          {section.links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={`link ${active ? "active" : ""}`.trim()}>
                <span>{link.label}</span>
                {link.badge && <span className="pill info">{link.badge}</span>}
              </Link>
            );
          })}
        </div>
      ))}

      {footer && <div className="sidebar-footer">{footer}</div>}
    </aside>
  );
}
