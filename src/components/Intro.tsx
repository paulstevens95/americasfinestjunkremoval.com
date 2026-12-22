import type { ReactNode } from "react";

interface Props {
  title: string;
  lede: ReactNode;
  crumb?: string;
  children?: ReactNode;
}

export function Intro({ title, lede, crumb, children }: Props) {
  return (
    <div className="wrap intro">
      {crumb && (
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> / <a href="/what-we-take">What we take</a> / <span aria-current="page">{crumb}</span>
        </nav>
      )}
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      {children}
    </div>
  );
}
