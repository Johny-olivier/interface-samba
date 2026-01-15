import { HardDrive } from "lucide-react";

interface StorageSegment {
  name: string;
  size: number;
  color: string;
}

const segments: StorageSegment[] = [
  { name: "Documents", size: 45, color: "bg-primary" },
  { name: "Projets", size: 25, color: "bg-success" },
  { name: "Archives", size: 15, color: "bg-warning" },
  { name: "Médias", size: 10, color: "bg-info" },
  { name: "Libre", size: 5, color: "bg-muted" },
];

export function StorageChart() {
  const totalUsed = segments.reduce((acc, s) => s.name !== "Libre" ? acc + s.size : acc, 0);
  
  return (
    <div className="bg-card border border-border rounded-xl p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Espace de stockage</h3>
        <HardDrive className="w-4 h-4 text-muted-foreground" />
      </div>

      {/* Progress bar */}
      <div className="h-3 rounded-full bg-muted flex overflow-hidden mb-4">
        {segments.map((segment, i) => (
          <div
            key={segment.name}
            className={`${segment.color} transition-all duration-500`}
            style={{ 
              width: `${segment.size}%`,
              animationDelay: `${i * 100}ms`
            }}
          />
        ))}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm mb-4">
        <span className="text-muted-foreground">Utilisé</span>
        <span className="font-medium text-foreground">{totalUsed}% (475 GB / 500 GB)</span>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2">
        {segments.map((segment) => (
          <div key={segment.name} className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${segment.color}`} />
            <span className="text-xs text-muted-foreground">{segment.name}</span>
            <span className="text-xs font-medium text-foreground ml-auto">{segment.size}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
