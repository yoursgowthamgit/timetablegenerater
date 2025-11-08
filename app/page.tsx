"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function LoginPage() {
  const { user, login, loading } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ Safe redirect using useEffect
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        router.push("/admin/dashboard");
      } else if (user.role === "faculty") {
        router.push("/faculty/dashboard");
      } else {
        router.push("/student/dashboard");
      }
    }
  }, [user, router]);

  const handleLogin = async () => {
    setError("");
    const success = await login(email, password);
    if (!success) {
      setError(
        "Invalid email or password. Try: admin@college.edu / prof.sharma@college.edu / student@college.edu with password: password"
      );
    }
  };

  // ✅ Show a loading/redirecting state when user is logged in
  if (user) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-lg">
        Redirecting to your dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">ATGS</h1>
            <p className="text-slate-400">
              Automatic Timetable Generator & Scheduler
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">
                Email
              </label>
              <Input
                type="email"
                placeholder="your@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                disabled={loading}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">
                Password
              </label>
              <Input
                type="password"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                disabled={loading}
              />
            </div>

            {error && (
              <Alert className="bg-red-900/20 border-red-800">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <AlertDescription className="text-red-300">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              {loading ? "Logging in..." : "Log In"}
            </Button>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-700">
            <p className="text-xs text-slate-400 text-center mb-3">
              Demo Credentials:
            </p>
            <div className="space-y-1 text-xs text-slate-400">
              <p>Admin: admin@college.edu</p>
              <p>Faculty: prof.sharma@college.edu</p>
              <p>Student: student@college.edu</p>
              <p>Password: password</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
