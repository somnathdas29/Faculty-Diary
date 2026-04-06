import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Mail, Lock, Loader2, BookOpen, ArrowLeft, Send } from 'lucide-react';
import api from '../lib/axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetMessage, setResetMessage] = useState(null);
  const [isResetting, setIsResetting] = useState(false);
  const { login, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isForgotPassword) {
      if (!email) return;
      setIsResetting(true);
      setResetMessage(null);
      try {
        await api.post('/api/auth/forgotpassword', { email });
        setResetMessage({ type: 'success', text: 'Reset link sent to your email.' });
      } catch (err) {
        setResetMessage({ type: 'error', text: err.response?.data?.message || 'Error sending link.' });
      } finally {
        setIsResetting(false);
      }
    } else {
      const result = await login({ email, password });
      if (result.success) {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen flex mesh-bg items-center justify-center p-4">
      <div className="w-full max-w-md glass rounded-3xl p-8 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-primary/20 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 rounded-full bg-accent/20 blur-2xl"></div>

        <Link to="/" className="absolute top-6 left-6 z-20 p-2 rounded-full bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors backdrop-blur-sm border border-border">
           <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="relative z-10 text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20 transform rotate-3">
             <BookOpen className="text-white h-8 w-8 -rotate-3" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">Sign in to your Faculty Diary</p>
        </div>

        {(!isForgotPassword && error) && (
          <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center">
            {error}
          </div>
        )}

        {isForgotPassword && resetMessage && (
          <div className={`mb-6 p-4 rounded-xl border text-sm text-center ${resetMessage.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-destructive/10 border-destructive/20 text-destructive'}`}>
            {resetMessage.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Mail className="h-5 w-5" />
              </div>
              <input
                type="email"
                placeholder="Email address"
                required
                className="w-full pl-11 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            {!isForgotPassword && (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            )}
          </div>

          {!isForgotPassword && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-border text-primary focus:ring-primary/20 bg-background" />
                <span className="text-muted-foreground">Remember me</span>
              </label>
              <button type="button" onClick={() => setIsForgotPassword(true)} className="font-medium text-primary hover:text-primary/80 transition-colors">Forgot password?</button>
            </div>
          )}

          {isForgotPassword && (
            <div className="flex justify-between items-center text-sm">
               <button type="button" onClick={() => setIsForgotPassword(false)} className="text-muted-foreground hover:text-foreground">Back to Login</button>
            </div>
          )}

          <button
            type="submit"
            disabled={isForgotPassword ? isResetting : isLoading}
            className="w-full py-3 px-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {isForgotPassword 
               ? (isResetting ? <Loader2 className="animate-spin h-5 w-5" /> : <><Send className="w-4 h-4"/> Send Reset Link</>)
               : (isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Sign In')
            }
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground relative z-10">
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-primary hover:underline">
            Request Access
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
