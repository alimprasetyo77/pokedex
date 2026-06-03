import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return <div className="container mx-auto grid grid-cols-3 gap-6 p-4">{children}</div>;
}
