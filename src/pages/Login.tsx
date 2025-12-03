import { useState, FormEvent, useEffect } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../features/auth/useAuth";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { useSearchParams, Navigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export const Login = () => {
  const { login, isLoading, isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const sessionExpired = searchParams.get("sessionExpired");

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (sessionExpired) {
      toast.warning("Session expired. Please login again.");
    }
  }, [sessionExpired]);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await login(credentials);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-100 dark:from-secondary-900 dark:to-secondary-800 px-4">
      <div className="max-w-md w-full">
        <div className="card p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">
              Admin Portal
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Sign in to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email"
              type="email"
              value={credentials.email}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
              placeholder="admin@example.com"
              required
              autoComplete="email"
            />

            <div className="w-full">
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials({ ...credentials, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="input-field pr-10 w-full"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200 transition-colors focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
              className="w-full"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 p-4 bg-secondary-50 dark:bg-secondary-700/50 rounded-lg">
            <p className="text-xs text-secondary-600 dark:text-secondary-400 text-center">
              Demo credentials:
              <br />
              (e.g., ava@example.com / password123)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
