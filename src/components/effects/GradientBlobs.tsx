import { cn } from "@/lib/utils";

interface GradientBlobsProps {
  className?: string;
}

export default function GradientBlobs({ className }: GradientBlobsProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent-2/20 blur-[140px] animate-float" />
      <div
        className="absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-accent/15 blur-[160px] animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-accent-2/10 blur-[140px] animate-float"
        style={{ animationDelay: "-1.5s" }}
      />
    </div>
  );
}
