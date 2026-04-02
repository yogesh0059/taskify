import { FolderKanban, DollarSign, Clock, CheckCircle2 } from "lucide-react";

const stats = [
  { label: "Total Projects", value: "24", icon: FolderKanban, gradient: "stat-gradient-1", iconColor: "text-primary" },
  { label: "Earnings", value: "$12,450", icon: DollarSign, gradient: "stat-gradient-2", iconColor: "text-accent" },
  { label: "Pending Tasks", value: "8", icon: Clock, gradient: "stat-gradient-3", iconColor: "text-destructive" },
  { label: "Completed Tasks", value: "142", icon: CheckCircle2, gradient: "stat-gradient-4", iconColor: "text-green-500" },
];

const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`${stat.gradient} rounded-xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 border border-border/50 cursor-default`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-sm">
              <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
