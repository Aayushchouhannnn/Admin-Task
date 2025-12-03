import { NavLink } from "react-router-dom";
import { Home, ClipboardList, Settings, Menu, X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

const navItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <Home className="w-5 h-5" />,
  },
  {
    name: "Items",
    path: "/items",
    icon: <ClipboardList className="w-5 h-5" />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <Settings className="w-5 h-5" />,
  },
];

export const Sidebar = ({
  isOpen,
  isCollapsed,
  onClose,
  onToggleCollapse,
}: SidebarProps) => {
  return (
    <>
      <div
        className={`fixed inset-0 bg-secondary-900/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          lg:fixed lg:z-30
          bg-white dark:bg-secondary-800
          border-r border-secondary-200 dark:border-secondary-700
          shadow-xl lg:shadow-none
          transform transition-all duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${isCollapsed ? "lg:w-20" : "w-64"}
        `}
      >
        <div className="flex flex-col h-full">
          <div
            className={`flex items-center h-[64.5px] border-b border-secondary-200 dark:border-secondary-700 ${
              isCollapsed
                ? "lg:justify-center lg:px-4"
                : "justify-between px-4 sm:px-6"
            }`}
          >
            <NavLink
              to="/dashboard"
              onClick={onClose}
              className={`flex items-center gap-2 transition-opacity duration-300 cursor-pointer hover:opacity-80 ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-600 text-white font-bold text-sm">
                AP
              </div>
              <h2 className="sm:text-[18px] text-lg font-bold text-primary-600 dark:text-primary-400">
                Admin Portal
              </h2>
            </NavLink>

            <div className="flex items-center gap-2">
              <button
                onClick={onToggleCollapse}
                className={`hidden lg:flex p-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors ${
                  isCollapsed ? "lg:mx-auto" : ""
                }`}
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                onClick={onClose}
                className="lg:hidden p-1.5 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-secondary-300 dark:scrollbar-thumb-secondary-700">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg font-medium transition-all duration-200 ${
                    isCollapsed
                      ? "lg:justify-center lg:px-3 lg:py-3"
                      : "px-4 py-3"
                  } ${
                    isActive
                      ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 shadow-sm"
                      : "text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700"
                  }`
                }
                title={isCollapsed ? item.name : ""}
              >
                {item.icon}
                <span
                  className={`transition-opacity duration-300 ${
                    isCollapsed ? "lg:hidden" : ""
                  }`}
                >
                  {item.name}
                </span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};
