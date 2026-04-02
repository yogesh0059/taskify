const projects = [
  { name: "E-commerce Redesign", client: "TechCorp", status: "Completed", deadline: "Mar 15, 2026" },
  { name: "Mobile App UI", client: "StartupXYZ", status: "In Progress", deadline: "Apr 20, 2026" },
  { name: "Brand Identity", client: "GreenLeaf Co.", status: "Pending", deadline: "May 01, 2026" },
  { name: "Dashboard Analytics", client: "DataFlow Inc.", status: "Completed", deadline: "Feb 28, 2026" },
  { name: "Landing Page", client: "CryptoVault", status: "In Progress", deadline: "Apr 10, 2026" },
];

const statusStyles: Record<string, string> = {
  Completed: "bg-green-100 text-green-700",
  "In Progress": "bg-primary/10 text-primary",
  Pending: "bg-orange-100 text-orange-700",
};

const ProjectList = () => {
  return (
    <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Recent Projects</h2>
      </div>

      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-muted-foreground uppercase tracking-wider">
              <th className="px-6 py-3 font-medium">Project</th>
              <th className="px-6 py-3 font-medium">Client</th>
              <th className="px-6 py-3 font-medium">Deadline</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, i) => (
              <tr
                key={i}
                className="border-t border-border/50 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4 text-sm font-medium text-foreground">{project.name}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{project.client}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{project.deadline}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[project.status]}`}>
                    {project.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden divide-y divide-border/50">
        {projects.map((project, i) => (
          <div key={i} className="px-5 py-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{project.name}</span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[project.status]}`}>
                {project.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{project.client}</span>
              <span>{project.deadline}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
