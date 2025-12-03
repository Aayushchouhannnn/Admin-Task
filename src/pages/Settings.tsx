import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../app/store";
import { toggleTheme } from "../features/theme/themeSlice";
import { Card } from "../components/ui/Card";
import { Info } from "lucide-react";

export const Settings = () => {
  const dispatch = useDispatch();
  const { mode } = useSelector((state: RootState) => state.theme);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-secondary-100">
          Settings
        </h1>
        <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
          Manage your application preferences
        </p>
      </div>

      <Card className="p-6">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-4">
            Appearance
          </h2>

          <div className="flex items-center justify-between py-4 border-b border-secondary-200 dark:border-secondary-700">
            <div className="flex-1">
              <h3 className="text-sm font-medium text-secondary-900 dark:text-secondary-100">
                Dark Mode
              </h3>
              <p className="mt-1 text-sm text-secondary-500 dark:text-secondary-400">
                Toggle between light and dark theme
              </p>
            </div>
            <button
              onClick={handleThemeToggle}
              className={`relative  inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                mode === "dark" ? "bg-primary-600" : "bg-secondary-200"
              }`}
              role="switch"
              aria-checked={mode === "dark"}
              aria-label="Toggle dark mode"
            >
              <span
                className={`pointer-events-none mt-[0.5px] inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  mode === "dark" ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="mt-6 p-4 bg-secondary-50 dark:bg-secondary-700/50 rounded-lg">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-secondary-600 dark:text-secondary-300">
                  <strong>Current theme:</strong>{" "}
                  <span className="capitalize">{mode}</span>
                </p>
                <p className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                  Your theme preference is saved and will persist across
                  sessions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-4">
            About
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-secondary-900 dark:text-secondary-100">
                Application
              </h3>
              <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                Items Admin Portal
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-secondary-900 dark:text-secondary-100">
                Technology Stack
              </h3>
              <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                React 18 • TypeScript • Redux Toolkit • Tailwind CSS
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-secondary-900 dark:text-secondary-100">
                Mock API
              </h3>
              <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                Powered by MSW (Mock Service Worker)
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
