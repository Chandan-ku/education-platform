"use client";

import React from "react";

type ElementTag = keyof React.JSX.IntrinsicElements | React.ElementType;

interface FadeInProps {
  as?: ElementTag;
  delay?: number;
  children: React.ReactNode;
  className?: string;
}

export default function FadeIn({
  as: Tag = "div",
  delay = 0,
  children,
  className = "",
}: FadeInProps) {
  const Component = Tag as React.ElementType;

  return (
    <Component
      className={`fade-in ${className}`.trim()}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
