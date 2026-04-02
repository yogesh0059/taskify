import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import StatsCards from "@/components/dashboard/StatsCards";
import ProjectList from "@/components/dashboard/ProjectList";
import AnalyticsCharts from "@/components/dashboard/AnalyticsCharts";
import ProjectsPage from "@/components/dashboard/ProjectsPage";
import TasksPage from "@/components/dashboard/TasksPage";
import AnalyticsPage from "@/components/dashboard/AnalyticsPage";
import ProfilePage from "@/components/dashboard/ProfilePage";

const Index = () => {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const titles: Record<string, string> = {
    dashboard: "Dashboard",
    projects: "Projects",
    tasks: "Tasks",
    analytics: "Analytics",
    profile: "Profile",
  };

  const renderContent = () => {
    switch (activeItem) {
      case "projects":
        return <ProjectsPage />;
      case "tasks":
        return <TasksPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Welcome back, <span className="gradient-text">John</span> 👋
              </h2>
              <p className="text-muted-foreground mt-1">Here's what's happening with your projects today.</p>
            </div>
            <StatsCards />
            <AnalyticsCharts />
            <ProjectList />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        activeItem={activeItem}
        onItemClick={setActiveItem}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <DashboardNavbar
        title={titles[activeItem] || "Dashboard"}
        sidebarCollapsed={sidebarCollapsed}
        onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main
        className={`transition-all duration-300 p-6 ${
          sidebarCollapsed ? "ml-[72px]" : "ml-[240px]"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Index;
