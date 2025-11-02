import { Home, Users, Settings, PhoneCall } from "lucide-react";

export type ActiveTab = "home" | "accountability" | "schedule" | "settings";

interface BottomNavigationProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs: Array<{ id: ActiveTab; label: string; icon: typeof Home }> = [
    { id: "home", label: "Home", icon: Home },
    { id: "accountability", label: "Partners", icon: Users },
    { id: "schedule", label: "Reminders", icon: PhoneCall },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <nav className="sticky bottom-0 z-40 w-full border-t border-white/60 bg-white/90 px-4 py-3 backdrop-blur">
      <div className="mx-auto flex max-w-md justify-around gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              aria-pressed={isActive}
              type="button"
              className={`flex flex-col items-center gap-1 rounded-2xl px-4 py-2 text-[11px] font-semibold uppercase tracking-wide transition-all ${
                isActive
                  ? "bg-gradient-to-br from-blue-500/90 to-indigo-500/90 text-white shadow-lg shadow-blue-500/25"
                  : "text-slate-500 hover:text-slate-700 hover:shadow-sm hover:shadow-blue-500/10"
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? "text-white" : "text-slate-400"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
