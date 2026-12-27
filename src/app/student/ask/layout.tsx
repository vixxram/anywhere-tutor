import { PlanGate } from "@/components/plans/gate";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PlanGate>{children}</PlanGate>;
}
