import type { ComponentType, ReactNode } from "react";

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  service?: { name: string; type: string; description: string };
  noindex?: boolean;
}

export interface Page {
  meta: PageMeta;
  Component: ComponentType;
}

export interface Faq {
  q: string;
  a: ReactNode;
}
