import { Home, Users, Settings, PhoneCall } from "lucide-react";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "accountability", label: "Partners", icon: Users },
    { id: "schedule", label: "Reminders", icon: PhoneCall },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <nav className="sticky bottom-0 z-40 w-full border-t border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="mx-auto flex max-w-md justify-around gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              aria-pressed={isActive}
              className={`flex flex-col items-center gap-1 rounded-xl px-4 py-2 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? "text-blue-600" : "text-slate-500"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
