import { WorkspaceShell } from "@/components/workspace-shell";
import { monitorCategories } from "@/lib/mock-data";

export default function Home() {
  return <WorkspaceShell categories={monitorCategories} />;
}
