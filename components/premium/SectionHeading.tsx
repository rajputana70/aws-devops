'use client';

import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  accent?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  accent,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`text-center ${className}`}>
      {accent && (
        <p className="text-xs tracking-widest uppercase text-primary mb-4 font-semibold">
          {accent}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
        <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
