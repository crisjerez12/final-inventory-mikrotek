
import React, { useState } from 'react';
import Logo from './icons/Logo.tsx';

interface LoginPageProps {
  onLogin: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('Username and password are required.');
      return;
    }
    
    setIsLoading(true);
    const result = await onLogin(username, password);
    setIsLoading(false);

    if (!result.success) {
      setError(result.error || 'Login failed. Please try again.');
    }
    // On success, the parent component will handle the state change.
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-background-paper p-4 bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:30px_30px]">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-background-default border-4 border-text-primary p-8 sm:p-12 shadow-neo-lg">
          <header className="mb-10 text-center">
            <Logo className="h-20 w-auto mx-auto" />
          </header>
          
          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-6">
              <div>
                <label 
                  htmlFor="username" 
                  className="block text-sm font-bold text-text-primary mb-2"
                >
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g., admin / staff"
                  className="w-full p-3 bg-background-paper border-2 border-text-primary text-text-primary placeholder-gray-400 focus:outline-none focus:bg-primary-main focus:ring-2 focus:ring-text-primary"
                  required
                  autoComplete="username"
                />
              </div>
              <div>
                <label 
                  htmlFor="password" 
                  className="block text-sm font-bold text-text-primary mb-2"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-3 bg-background-paper border-2 border-text-primary text-text-primary placeholder-gray-400 focus:outline-none focus:bg-primary-main focus:ring-2 focus:ring-text-primary"
                  required
                  autoComplete="current-password"
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 text-center text-red-600 bg-red-100 border border-red-600 p-2 text-sm">
                {error}
              </p>
            )}

            <div className="mt-10">
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary-main text-text-primary font-bold text-lg p-4 border-2 border-text-primary shadow-neo-sm transition-all duration-150 ease-in-out hover:bg-primary-dark active:shadow-none active:transform active:translate-x-0.5 active:translate-y-0.5 disabled:bg-gray-300 disabled:shadow-none disabled:cursor-not-allowed"
              >
                {isLoading ? 'Logging In...' : 'Log In'}
              </button>
            </div>
          </form>
        </div>
        <footer className="text-center mt-6 text-text-primary text-sm">
          &copy; {new Date().getFullYear()} Mikrotek. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default LoginPage;