import AnalyticsCharts from "./AnalyticsCharts";
import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from "lucide-react";

const kpis = [
  { label: "Revenue Growth", value: "+24%", icon: TrendingUp, positive: true },
  { label: "Avg. Project Value", value: "$2,840", icon: DollarSign, positive: true },
  { label: "Client Retention", value: "87%", icon: BarChart3, positive: true },
  { label: "Overdue Tasks", value: "3", icon: TrendingDown, positive: false },
];

const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Analytics</h2>
        <p className="text-muted-foreground mt-1">Insights into your freelance performance.</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-card rounded-xl border border-border shadow-card p-4 hover:shadow-card-hover transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <kpi.icon className={`w-4 h-4 ${kpi.positive ? "text-green-500" : "text-destructive"}`} />
              <span className="text-xs text-muted-foreground">{kpi.label}</span>
            </div>
            <p className={`text-xl font-bold ${kpi.positive ? "text-foreground" : "text-destructive"}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      <AnalyticsCharts />
    </div>
  );
};

export default AnalyticsPage;
