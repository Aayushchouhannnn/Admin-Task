import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../features/auth/useAuth";
import { useAuthInit } from "../../hooks/useAuthInit";
import { ConfirmModal } from "../ui/ConfirmModal";
import { Menu, LogOut, ChevronDown } from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

export const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useAuthInit();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handleLogoutClick = () => {
    setIsDropdownOpen(false);
    setShowLogoutModal(true);
  };

  return (
    <header className="bg-white dark:bg-secondary-800 border-b border-secondary-200 dark:border-secondary-700 sticky top-0 z-40 shadow-sm">
      <div className="px-4 sm:px-6 lg:pl-4 lg:pr-2">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2">
              <div className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg bg-primary-600 text-white font-bold text-sm">
                IA
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-secondary-900 dark:text-secondary-100">
                <span className="hidden sm:inline">Items Admin</span>
                <span className="sm:hidden">Admin</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-secondary-900 dark:text-secondary-100 truncate max-w-[120px] md:max-w-none">
                {user?.name}
              </p>
              <p className="text-xs text-secondary-500 dark:text-secondary-400 truncate max-w-[120px] md:max-w-none">
                {user?.email}
              </p>
            </div>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 hover:bg-secondary-50 dark:hover:bg-secondary-700 rounded-lg p-1.5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label="User menu"
              >
                <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-secondary-600 dark:text-secondary-400 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 py-1 z-50">
                  <button
                    onClick={handleLogoutClick}
                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-secondary-700 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={logout}
        title="Logout Confirmation"
        message="Are you sure you want to logout? You will need to login again to access the portal."
        confirmText="Yes, Logout"
        cancelText="Cancel"
        variant="danger"
        icon={<LogOut className="w-6 h-6" />}
      />
    </header>
  );
};
