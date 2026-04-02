import { useState } from "react";
import { CheckCircle2, Circle, Clock, AlertCircle } from "lucide-react";

interface Task {
  id: number;
  title: string;
  project: string;
  priority: "High" | "Medium" | "Low";
  status: "To Do" | "In Progress" | "Done";
  completed: boolean;
}

const initialTasks: Task[] = [
  { id: 1, title: "Design homepage wireframe", project: "E-commerce Redesign", priority: "High", status: "In Progress", completed: false },
  { id: 2, title: "Create color palette", project: "Brand Identity", priority: "Medium", status: "To Do", completed: false },
  { id: 3, title: "Implement auth flow", project: "Mobile App UI", priority: "High", status: "In Progress", completed: false },
  { id: 4, title: "Write project proposal", project: "Portfolio Website", priority: "Low", status: "To Do", completed: false },
  { id: 5, title: "Deploy staging build", project: "Dashboard Analytics", priority: "Medium", status: "Done", completed: true },
  { id: 6, title: "Client feedback review", project: "Landing Page", priority: "High", status: "To Do", completed: false },
  { id: 7, title: "Setup CI/CD pipeline", project: "Dashboard Analytics", priority: "Low", status: "Done", completed: true },
  { id: 8, title: "Responsive testing", project: "E-commerce Redesign", priority: "Medium", status: "In Progress", completed: false },
];

const priorityStyles: Record<string, string> = {
  High: "text-destructive",
  Medium: "text-primary",
  Low: "text-muted-foreground",
};

const statusFilters = ["All", "To Do", "In Progress", "Done"] as const;

const TasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<string>("All");

  const toggleComplete = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => t.id === id ? { ...t, completed: !t.completed, status: !t.completed ? "Done" : "To Do" } : t)
    );
  };

  const filtered = filter === "All" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Tasks</h2>
        <p className="text-muted-foreground mt-1">Track and manage your task pipeline.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
              filter === s ? "bg-primary text-primary-foreground shadow-sm" : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filtered.map((task) => (
          <div
            key={task.id}
            className={`bg-card rounded-xl border border-border shadow-card p-4 flex items-center gap-4 transition-all duration-200 hover:shadow-card-hover group ${
              task.completed ? "opacity-60" : ""
            }`}
          >
            <button onClick={() => toggleComplete(task.id)} className="flex-shrink-0 transition-transform hover:scale-110">
              {task.completed
                ? <CheckCircle2 className="w-5 h-5 text-green-500" />
                : <Circle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              }
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>{task.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{task.project}</p>
            </div>
            <div className="hidden sm:flex items-center gap-3">
              <span className={`text-xs font-medium flex items-center gap-1 ${priorityStyles[task.priority]}`}>
                {task.priority === "High" ? <AlertCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                {task.priority}
              </span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                task.status === "Done" ? "bg-green-100 text-green-700" : task.status === "In Progress" ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"
              }`}>
                {task.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
