import React from "react";

interface CardProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  action,
  children,
  className = "",
}) => {
  return (
    <div className={`card ${className}`.trim()}>
      {(title || description || action) && (
        <header className="card-header">
          <div className="card-header-text">
            {title && <h3 className="card-title">{title}</h3>}
            {description && <p className="card-description">{description}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </div>
  );
};

export default Card;
