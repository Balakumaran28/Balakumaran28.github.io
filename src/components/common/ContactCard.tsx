import React from "react";

export interface ContactCardProps {
  href?: string;
  icon: React.ReactNode;
  label: string;
  sub: string;
}

export function ContactCard({ href, icon, label, sub }: ContactCardProps) {
  const content = (
    <>
      {icon}
      <span>{label}</span>
      <small>{sub}</small>
    </>
  );

  return href ? (
    <a
      className="contact-card"
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
    >
      {content}
    </a>
  ) : (
    <div className="contact-card">{content}</div>
  );
}

