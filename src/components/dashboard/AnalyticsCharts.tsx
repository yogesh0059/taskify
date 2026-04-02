import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const earningsData = [
  { month: "Jan", earnings: 2400 },
  { month: "Feb", earnings: 1800 },
  { month: "Mar", earnings: 3200 },
  { month: "Apr", earnings: 2800 },
  { month: "May", earnings: 3600 },
  { month: "Jun", earnings: 4100 },
  { month: "Jul", earnings: 3800 },
];

const tasksData = [
  { month: "Jan", completed: 18 },
  { month: "Feb", completed: 12 },
  { month: "Mar", completed: 24 },
  { month: "Apr", completed: 20 },
  { month: "May", completed: 28 },
  { month: "Jun", completed: 32 },
  { month: "Jul", completed: 26 },
];

const AnalyticsCharts = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Earnings Line Chart */}
      <div className="bg-card rounded-xl border border-border shadow-card p-5">
        <h3 className="text-base font-semibold text-foreground mb-4">Monthly Earnings</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={earningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220 10% 50%)" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(220 10% 50%)" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(0 0% 100%)",
                  border: "1px solid hsl(220 15% 91%)",
                  borderRadius: "0.75rem",
                  boxShadow: "0 4px 24px -4px hsl(243 75% 59% / 0.08)",
                }}
                formatter={(value: number) => [`$${value}`, "Earnings"]}
              />
              <Line
                type="monotone"
                dataKey="earnings"
                stroke="hsl(243 75% 59%)"
                strokeWidth={2.5}
                dot={{ fill: "hsl(243 75% 59%)", r: 4 }}
                activeDot={{ r: 6, fill: "hsl(243 75% 59%)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tasks Bar Chart */}
      <div className="bg-card rounded-xl border border-border shadow-card p-5">
        <h3 className="text-base font-semibold text-foreground mb-4">Tasks Completed</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={tasksData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220 10% 50%)" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(220 10% 50%)" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(0 0% 100%)",
                  border: "1px solid hsl(220 15% 91%)",
                  borderRadius: "0.75rem",
                  boxShadow: "0 4px 24px -4px hsl(243 75% 59% / 0.08)",
                }}
              />
              <Bar dataKey="completed" fill="hsl(200 80% 55%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
