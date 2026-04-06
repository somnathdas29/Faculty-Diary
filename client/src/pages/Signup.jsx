import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { User, Mail, Lock, Building, GraduationCap, Loader2, Hash, BookOpen, ArrowLeft } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    email: '',
    password: '',
    department: '',
    designation: '',
    role: 'faculty', // default or use a toggle for admin
  });
  
  const { signup, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await signup(formData);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex mesh-bg items-center justify-center p-4">
      <div className="w-full max-w-2xl glass rounded-3xl p-8 md:p-10 relative overflow-hidden my-8">
        <div className="absolute top-0 right-0 mr-10 mt-10 w-40 h-40 rounded-full bg-primary/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 ml-10 mb-10 w-40 h-40 rounded-full bg-accent/20 blur-3xl"></div>

        <Link to="/" className="absolute top-6 left-6 z-20 p-2 rounded-full bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors backdrop-blur-sm border border-border">
           <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="relative z-10 text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20 transform rotate-3">
             <BookOpen className="text-white h-8 w-8 -rotate-3" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Join the Network</h1>
          <p className="text-muted-foreground mt-2">Create your Faculty Diary account</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <User className="h-5 w-5" />
              </div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="w-full pl-11 pr-4 py-3 bg-secondary0  border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Hash className="h-5 w-5" />
              </div>
              <input
                type="text"
                name="employeeId"
                placeholder="Employee ID"
                required
                className="w-full pl-11 pr-4 py-3 bg-secondary0  border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                value={formData.employeeId}
                onChange={handleChange}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Mail className="h-5 w-5" />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email address"
                required
                className="w-full pl-11 pr-4 py-3 bg-secondary0  border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Lock className="h-5 w-5" />
              </div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                className="w-full pl-11 pr-4 py-3 bg-secondary0  border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Building className="h-5 w-5" />
              </div>
              <input
                type="text"
                name="department"
                placeholder="Department (e.g. Computer Science)"
                required
                className="w-full pl-11 pr-4 py-3 bg-secondary0  border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                value={formData.department}
                onChange={handleChange}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <GraduationCap className="h-5 w-5" />
              </div>
              <input
                type="text"
                name="designation"
                placeholder="Designation (e.g. Assistant Professor)"
                required
                className="w-full pl-11 pr-4 py-3 bg-secondary0  border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl outline-none transition-all placeholder:text-muted-foreground/70"
                value={formData.designation}
                onChange={handleChange}
              />
            </div>
            
            <div className="md:col-span-2">
                 <div className="flex gap-4 p-1 glass rounded-xl inline-flex w-full md:w-auto">
                    <button 
                       type="button" 
                       onClick={() => setFormData({...formData, role: 'faculty'})}
                       className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all ${formData.role === 'faculty' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/80'}`}
                    >
                        Faculty
                    </button>
                    <button 
                       type="button"
                       onClick={() => setFormData({...formData, role: 'admin'})}
                       className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all ${formData.role === 'admin' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/80'}`}
                    >
                        Admin
                    </button>
                 </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Create Account'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground relative z-10">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
