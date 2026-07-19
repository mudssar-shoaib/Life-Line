import { AlertTriangle } from "lucide-react";

export function EmergencyBanner() {
  return (
    <div className="gradient-hero relative overflow-hidden text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 py-2.5 text-center text-sm font-medium sm:px-6">
        <AlertTriangle className="h-4 w-4 animate-pulse" />
        <span className="hidden sm:inline">URGENT:</span>
        <span>O− and B− needed at Jinnah Hospital — call 1122 to help</span>
      </div>
    </div>
  );
}
