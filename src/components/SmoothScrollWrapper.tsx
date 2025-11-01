"use client";

import { ReactNode } from "react";

export default function SmoothScrollWrapper({ children }: { children: ReactNode }) {
  return <div className="overflow-x-hidden scroll-smooth">{children}</div>;
}
