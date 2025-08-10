import { useState } from "react";
import { statusTheme } from "../common/theme/Theme";

const sidebarItems = [
  { label: "Home", icon: "🏠" },
  { label: "Profile", icon: "👤" },
  { label: "Settings", icon: "⚙️" },
];

export const SideBar: React.FC = () => {
  const t = statusTheme.dashboard;
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div
      className={`transition-all duration-300 ${sidebarOpen ? "w-56" : "w-16"} ${
        t.sidebarBg
      } rounded-2xl shadow-xl p-4 flex flex-col`}
    >
      <button
        className={`mb-6 self-end text-gray-400 hover:text-gray-700`}
        onClick={() => setSidebarOpen((open) => !open)}
        title={sidebarOpen ? "Collapse" : "Expand"}
      >
        {sidebarOpen ? "⏴" : "⏵"}
      </button>
      {sidebarItems.map((item) => (
        <div key={item.label} className="flex items-center gap-3 mb-4 cursor-pointer hover:bg-gray-100 rounded-lg p-2">
          <span className="text-xl">{item.icon}</span>
          {sidebarOpen && <span className={`${t.sidebarText} font-medium`}>{item.label}</span>}
        </div>
      ))}
    </div>
  );
};
