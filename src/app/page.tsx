"use client";
import { useAuth } from "@/contexts/AuthContext";

export default function Home() {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center p-8 text-dim">
      <div className="neu-surface p-12">
        <main className="w-full max-w-lg text-center space-y-6">
          <h1 className="text-3xl font-bold text-soft">Quizzer</h1>
          <p className="text-dim">Create and share simple multiple-choice quizzes.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {loading ? null : user ? (
              <a className="neu-button hover-scale px-4 py-2 text-center" href="/dashboard">
                      Go to Dashboard
              </a>
            ) : (
              <>
                <a className="neu-button hover-scale px-4 py-2 text-center" href="/signup">
                  Sign up
                </a>
                <a className="neu-button hover-scale px-4 py-2 text-center" href="/login">
                  Log in
                </a>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
