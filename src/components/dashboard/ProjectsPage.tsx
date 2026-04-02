import { useState } from "react";
import { X, Calendar, User, ExternalLink } from "lucide-react";

const projects = [
  { name: "E-commerce Redesign", client: "TechCorp", status: "Completed", deadline: "Mar 15, 2026", description: "Complete redesign of the e-commerce platform with modern UI/UX patterns.", budget: "$4,500" },
  { name: "Mobile App UI", client: "StartupXYZ", status: "In Progress", deadline: "Apr 20, 2026", description: "Design and prototype a mobile application for fitness tracking.", budget: "$3,200" },
  { name: "Brand Identity", client: "GreenLeaf Co.", status: "Pending", deadline: "May 01, 2026", description: "Full brand identity package including logo, colors, and guidelines.", budget: "$2,800" },
  { name: "Dashboard Analytics", client: "DataFlow Inc.", status: "Completed", deadline: "Feb 28, 2026", description: "Analytics dashboard with real-time data visualization components.", budget: "$5,100" },
  { name: "Landing Page", client: "CryptoVault", status: "In Progress", deadline: "Apr 10, 2026", description: "High-conversion landing page with animations and A/B testing setup.", budget: "$1,900" },
  { name: "Portfolio Website", client: "Jane Doe", status: "Pending", deadline: "May 15, 2026", description: "Personal portfolio website with project showcases and blog.", budget: "$2,200" },
];

const statusStyles: Record<string, string> = {
  Completed: "bg-green-100 text-green-700",
  "In Progress": "bg-primary/10 text-primary",
  Pending: "bg-orange-100 text-orange-700",
};

const ProjectsPage = () => {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Projects</h2>
        <p className="text-muted-foreground mt-1">Manage and track all your freelance projects.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {projects.map((project) => (
          <div
            key={project.name}
            onClick={() => setSelected(project)}
            className="bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 p-5 cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{project.name}</h3>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[project.status]}`}>{project.status}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><User className="w-3 h-3" />{project.client}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{project.deadline}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="bg-card rounded-2xl border border-border shadow-card-hover p-6 w-full max-w-md mx-4 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">{selected.name}</h3>
              <button onClick={() => setSelected(null)} className="p-1 rounded-lg hover:bg-secondary transition-colors text-muted-foreground"><X className="w-4 h-4" /></button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{selected.description}</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Client</span><span className="font-medium text-foreground">{selected.client}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Deadline</span><span className="font-medium text-foreground">{selected.deadline}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Budget</span><span className="font-medium text-foreground">{selected.budget}</span></div>
              <div className="flex justify-between items-center"><span className="text-muted-foreground">Status</span><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[selected.status]}`}>{selected.status}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
