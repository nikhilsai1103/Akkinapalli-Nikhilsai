import React, { useState } from 'react';
import { Role } from '../types';
import { ShieldCheck, User, GraduationCap, ArrowLeft, Mail, Lock, Loader2 } from 'lucide-react';

interface LoginProps {
  onLogin: (role: Role) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setError('');
    // Pre-fill for demo purposes
    setEmail(role === Role.ADMIN ? 'admin@nova.edu' : 'alice@nova.edu');
    setPassword(''); 
  };

  const handleBack = () => {
    setSelectedRole(null);
    setError('');
    setEmail('');
    setPassword('');
    setIsLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (selectedRole === Role.ADMIN) {
      if (email.toLowerCase() === 'admin@nova.edu' && password === 'admin123') {
        onLogin(Role.ADMIN);
      } else {
        setError('Invalid administrator credentials.');
        setIsLoading(false);
      }
    } else if (selectedRole === Role.STUDENT) {
      if (email.toLowerCase() === 'alice@nova.edu' && password === 'student123') {
        onLogin(Role.STUDENT);
      } else {
        setError('Invalid student credentials.');
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[600px]">
        
        {/* Left Side - Brand */}
        <div className="md:w-1/2 bg-indigo-900 p-12 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
          </div>
          
          <div className="z-10">
             <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-lg mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
             </div>
             <h1 className="text-4xl font-bold mb-2">Nova Academica</h1>
             <p className="text-indigo-200 text-lg">The future of campus management.</p>
          </div>

          <div className="z-10 mt-12">
            <p className="text-sm text-indigo-300 mb-4">Powered by</p>
            <div className="flex items-center gap-2 text-white font-semibold opacity-80">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Google Gemini AI
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="md:w-1/2 p-12 flex flex-col justify-center bg-white relative">
          
          {!selectedRole ? (
            // Role Selection View
            <div className="transition-all duration-300">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
              <p className="text-slate-500 mb-10">Please select your portal to continue.</p>

              <div className="space-y-4">
                <button
                  onClick={() => handleRoleSelect(Role.ADMIN)}
                  className="w-full group relative flex items-center gap-4 p-5 rounded-2xl border border-slate-200 hover:border-indigo-600 hover:shadow-lg hover:shadow-indigo-500/10 bg-white transition-all duration-300 text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-indigo-50 group-hover:bg-indigo-600 flex items-center justify-center transition-colors duration-300">
                    <ShieldCheck className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Admin Portal</h3>
                    <p className="text-sm text-slate-500">Faculty & Staff access</p>
                  </div>
                </button>

                <button
                  onClick={() => handleRoleSelect(Role.STUDENT)}
                  className="w-full group relative flex items-center gap-4 p-5 rounded-2xl border border-slate-200 hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-500/10 bg-white transition-all duration-300 text-left"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 group-hover:bg-emerald-600 flex items-center justify-center transition-colors duration-300">
                    <User className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Student Portal</h3>
                    <p className="text-sm text-slate-500">View grades & schedule</p>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            // Login Form View
            <div className="transition-all duration-300">
              <button 
                onClick={handleBack}
                className="absolute top-8 left-8 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="mb-8 mt-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${selectedRole === Role.ADMIN ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {selectedRole === Role.ADMIN ? <ShieldCheck className="w-6 h-6" /> : <User className="w-6 h-6" />}
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {selectedRole === Role.ADMIN ? 'Admin Sign In' : 'Student Sign In'}
                </h2>
                <p className="text-slate-500 text-sm mt-1">Enter your credentials to access the dashboard.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      placeholder="name@nova.edu"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-white font-semibold shadow-lg shadow-indigo-500/20 transition-all ${
                    isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-[0.98]'
                  } ${selectedRole === Role.ADMIN ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    'Sign In'
                  )}
                </button>

                {/* Demo Credentials Hint */}
                <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-2 tracking-wider">Demo Credentials</p>
                  <div className="space-y-1 text-xs text-slate-600 font-mono">
                    <div className="flex justify-between">
                      <span>Email:</span>
                      <span className="select-all">{selectedRole === Role.ADMIN ? 'admin@nova.edu' : 'alice@nova.edu'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Password:</span>
                      <span className="select-all">{selectedRole === Role.ADMIN ? 'admin123' : 'student123'}</span>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          )}
          
          <p className="absolute bottom-8 left-0 w-full text-center text-xs text-slate-400">
            &copy; 2024 Nova Academica Inc.
          </p>
        </div>

      </div>
    </div>
  );
};
