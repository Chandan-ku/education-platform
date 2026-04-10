"use client";

import React from "react";

interface ModalProps {
  open: boolean;
  title?: string;
  description?: string;
  onClose: () => void;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  title,
  description,
  onClose,
  children,
  actions,
}) => {
  if (!open) return null;

  return (
    <div className="overlay fade-in" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {(title || description) && (
          <header style={{ marginBottom: 12 }}>
            {title && (
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{title}</h3>
            )}
            {description && (
              <p style={{ margin: "6px 0 0", color: "var(--muted)", lineHeight: 1.5 }}>
                {description}
              </p>
            )}
          </header>
        )}
        <div style={{ marginBottom: actions ? 14 : 0 }}>{children}</div>
        {actions && (
          <footer style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
            {actions}
          </footer>
        )}
      </div>
    </div>
  );
};

export default Modal;
