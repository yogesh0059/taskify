import { useState, useRef, useEffect } from "react";
import { Search, Bell, Menu, LogOut, Settings, User } from "lucide-react";

interface DashboardNavbarProps {
  title: string;
  sidebarCollapsed: boolean;
  onMenuToggle: () => void;
}

const DashboardNavbar = ({ title, sidebarCollapsed, onMenuToggle }: DashboardNavbarProps) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setShowProfile(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const notifications = [
    { text: "New payment received — $1,200", time: "2m ago" },
    { text: "Project deadline approaching", time: "1h ago" },
    { text: "Client left feedback", time: "3h ago" },
  ];

  return (
    <header
      className={`h-16 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-6 transition-all duration-300 ${
        sidebarCollapsed ? "ml-[72px]" : "ml-[240px]"
      }`}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-foreground">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 bg-secondary rounded-full px-4 py-2 w-64">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-full"
          />
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            className="relative p-2 rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>
          {showNotifications && (
            <div className="absolute right-0 top-12 w-72 bg-card rounded-xl border border-border shadow-card-hover p-2 animate-scale-in z-50">
              <p className="text-xs font-semibold text-foreground px-3 py-2">Notifications</p>
              {notifications.map((n, i) => (
                <div key={i} className="px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                  <p className="text-sm text-foreground">{n.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center cursor-pointer"
          >
            <span className="text-primary-foreground text-sm font-semibold">JD</span>
          </button>
          {showProfile && (
            <div className="absolute right-0 top-12 w-48 bg-card rounded-xl border border-border shadow-card-hover p-1.5 animate-scale-in z-50">
              {[
                { icon: User, label: "Profile" },
                { icon: Settings, label: "Settings" },
                { icon: LogOut, label: "Log out" },
              ].map((item) => (
                <button key={item.label} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
