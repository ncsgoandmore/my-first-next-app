import type { ReactNode } from "react";
import PersistenceProbe from "./components/PersistenceProbe";

export default function RootTemplate({ children }: { children: ReactNode }) {
  return <><div className="demo-strip"><PersistenceProbe label="template" /></div>{children}</>;
}
