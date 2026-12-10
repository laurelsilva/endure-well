import type { ReactNode } from "react";

export function PageLayout({ children }: { children: ReactNode }) {
  return <div className="site-container page-layout">{children}</div>;
}

export function PageHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <header className="page-header">
      <p className="page-label">{label}</p>
      <h1 className="page-title">{title}</h1>
    </header>
  );
}
