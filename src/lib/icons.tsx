import {
  ScanText, Network, ShieldCheck, Boxes, Cpu, Minimize2, Gauge, FileSearch,
  Code2, BrainCircuit, FlaskConical, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  ScanText, Network, ShieldCheck, Boxes, Cpu, Minimize2, Gauge, FileSearch,
  Code2, BrainCircuit, FlaskConical,
};
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Boxes;
  return <C className={className} aria-hidden />;
}
