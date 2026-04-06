import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { BookOpen, Calendar, ClipboardList, Shield, ArrowRight, Zap, Target, Users, Clock, Award, LineChart } from 'lucide-react';

const Landing = () => {
  const { isAuthenticated, user, isLoading } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/dashboard');
    }
  }, [isAuthenticated, isLoading, user, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen mesh-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden font-sans">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-2deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delay { animation: float-delay 7s ease-in-out infinite; }
        .glass-panel { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3); }
        .mesh-gradient-bg { background-color: #0f0e2a; background-image: radial-gradient(at 0% 0%, hsla(260,100%,70%,0.2) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(320,100%,60%,0.2) 0px, transparent 50%), radial-gradient(at 50% 100%, hsla(240,100%,60%,0.3) 0px, transparent 50%); }
      `}</style>

      {/* Dynamic Background Orbs */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-accent opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem] animate-pulse duration-1000" />
      </div>

      {/* Floating Left Social Bar */}
      <div className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col gap-4 z-50 animate-in fade-in slide-in-from-left-8 duration-1000 delay-500">
         <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-foreground/70 hover:text-primary hover:scale-110 transition-all shadow-xl hover:border-primary/40 hover:bg-primary/5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
         </a>
         <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-foreground/70 hover:text-primary hover:scale-110 transition-all shadow-xl hover:border-primary/40 hover:bg-primary/5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
         </a>
         <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-foreground/70 hover:text-primary hover:scale-110 transition-all shadow-xl hover:border-primary/40 hover:bg-primary/5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
         </a>
      </div>

      {/* Hero Section */}
      <div className="relative isolate pt-14 lg:pt-8 min-h-screen flex items-center justify-center mesh-gradient-bg">
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Text Content */}
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 animate-in fade-in slide-in-from-left-8 duration-1000 pt-20 lg:pt-0">
            <h1 className="mt-24 sm:mt-32 lg:mt-16 text-5xl font-extrabold tracking-tight sm:text-7xl mb-6 bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent drop-shadow-sm">
              The <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Faculty Diary</span>
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-foreground/70 mb-10">
              A premium, all-in-one institutional scheduling platform. Effortlessly log class remarks, track critical research milestones, and orchestrate academic events with unparalleled clarity.
            </p>
            
            <div className="mt-10 flex items-center gap-x-6">
              <Link 
                to="/login"
                className="group rounded-2xl bg-primary px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-primary/25 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                Faculty Login
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/signup"
                className="text-sm font-semibold leading-6 bg-secondary/80 hover:bg-secondary px-8 py-4 rounded-2xl border border-border transition-all hover:scale-105 active:scale-95 flex gap-2 items-center"
              >
                Sign Up <Shield className="w-4 h-4 text-accent" />
              </Link>
            </div>
            

          </div>

          {/* Abstract Floating UI Representation */}
          <div className="mx-auto mt-16 lg:mt-0 lg:max-w-none flex justify-center lg:justify-end w-full max-w-lg lg:max-w-xl animate-in fade-in slide-in-from-right-8 duration-1000">
             <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] sm:aspect-square">
                
                {/* Back Card */}
                <div className="absolute top-0 right-0 w-3/4 h-3/4 glass-panel rounded-3xl p-6 animate-float-delay z-0">
                   <div className="h-4 w-1/3 bg-white/20 rounded-full mb-6 relative overflow-hidden"><div className="absolute top-0 left-0 h-full w-1/2 bg-accent/50 rounded-full blur-[2px]"></div></div>
                   <div className="space-y-4">
                      <div className="h-12 w-full bg-secondary/40 rounded-xl border border-white/5 opacity-80 backdrop-blur-md"></div>
                      <div className="h-12 w-full bg-secondary/40 rounded-xl border border-white/5 opacity-60 backdrop-blur-md"></div>
                      <div className="h-12 w-full bg-secondary/40 rounded-xl border border-white/5 opacity-40 backdrop-blur-md"></div>
                   </div>
                </div>

                {/* Front Main Card */}
                <div className="absolute bottom-0 left-0 w-4/5 h-4/5 glass-panel rounded-3xl p-6 md:p-8 animate-float z-10 border border-primary/20 shadow-2xl shadow-primary/20">
                   <div className="flex justify-between items-center mb-8">
                      <div className="flex items-center gap-3">
                         <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
                            <Calendar className="text-white w-6 h-6" />
                         </div>
                         <div>
                            <div className="h-4 w-24 bg-white/20 rounded-full mb-2"></div>
                            <div className="h-2 w-16 bg-white/10 rounded-full"></div>
                         </div>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center border border-white/10">
                         <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                      </div>
                   </div>
                   
                   {/* Fake Data Visualization */}
                   <div className="space-y-5">
                      <div className="w-full bg-secondary/30 rounded-2xl p-4 border border-white/5 flex gap-4 items-center">
                         <div className="w-2 h-10 bg-primary rounded-full"></div>
                         <div className="flex-1">
                            <div className="h-3 w-1/2 bg-white/20 rounded-full mb-2"></div>
                            <div className="h-2 w-1/4 bg-white/10 rounded-full"></div>
                         </div>
                         <div className="text-xs font-bold text-primary">Live</div>
                      </div>
                      <div className="w-full bg-secondary/30 rounded-2xl p-4 border border-white/5 flex gap-4 items-center opacity-70">
                         <div className="w-2 h-10 bg-accent rounded-full"></div>
                         <div className="flex-1">
                            <div className="h-3 w-2/3 bg-white/20 rounded-full mb-2"></div>
                            <div className="h-2 w-1/3 bg-white/10 rounded-full"></div>
                         </div>
                      </div>
                   </div>
                   
                   <div className="mt-8 flex justify-between items-end">
                      <div className="h-24 w-12 bg-primary/20 rounded-t-lg relative"><div className="absolute bottom-0 w-full h-16 bg-primary rounded-t-lg"></div></div>
                      <div className="h-24 w-12 bg-accent/20 rounded-t-lg relative"><div className="absolute bottom-0 w-full h-20 bg-accent rounded-t-lg"></div></div>
                      <div className="h-24 w-12 bg-purple-500/20 rounded-t-lg relative"><div className="absolute bottom-0 w-full h-10 bg-purple-500 rounded-t-lg"></div></div>
                      <div className="h-24 w-12 bg-blue-500/20 rounded-t-lg relative"><div className="absolute bottom-0 w-full h-14 bg-blue-500 rounded-t-lg"></div></div>
                   </div>
                </div>
                
                {/* Floating Notification Badge */}
                <div className="absolute top-1/2 -right-8 glass-panel rounded-2xl p-4 animate-float z-20 flex items-center gap-3 border border-emerald-500/30">
                   <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <Target className="w-4 h-4" />
                   </div>
                   <div>
                      <div className="font-bold text-sm">Goal Met</div>
                      <div className="text-xs text-foreground/50">Research 100%</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Feature Section */}
      <div className="py-24 sm:py-32 relative z-10 bg-background/50 backdrop-blur-3xl rounded-t-[3rem] border-t border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <h2 className="text-base font-semibold leading-7 text-primary tracking-widest uppercase">Deploy Instantly</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
              Everything you need to run your department.
            </p>
            <p className="mt-6 text-lg leading-8 text-foreground/60">
              Transform the chaos of academia into a beautifully orchestrated symphony. Manage your day, your research, and your remarks seamlessly.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {[
                { name: 'Smart Scheduling', description: 'Visually map out your week with our intuitive drag-and-drop compatible interfaces matching institutional timelines.', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                { name: 'Class Remarks Log', description: 'Keep a meticulous record of topics covered, attendance stats, and class statuses securely stored in the cloud.', icon: ClipboardList, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                { name: 'Research Pipeline', description: 'Visualize long-term projects and research goals with auto-calculating milestone completion bars.', icon: LineChart, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                { name: 'Global Calendar', description: 'Institutional events and holidays seamlessly overlay with your personal schedule in a single, unified view.', icon: Calendar, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                { name: 'Administrative Power', description: 'Complete oversight for department heads to manage faculty accounts, broadcast schedules, and track activity.', icon: Shield, color: 'text-rose-500', bg: 'bg-rose-500/10' },
                { name: 'Progressive Web App', description: 'Install directly to your device home screen for lightning-fast, native-like mobile accessibility anywhere on campus.', icon: Zap, color: 'text-primary', bg: 'bg-primary/10' },
              ].map((feature, idx) => (
                <div key={feature.name} className="flex flex-col glass-panel p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 hover:shadow-2xl hover:border-white/20 group">
                  <dt className="flex items-center gap-x-3 text-lg font-semibold leading-7 text-foreground">
                    <div className={`h-12 w-12 flex items-center justify-center rounded-2xl ${feature.bg} ${feature.color} group-hover:scale-110 transition-transform`}>
                      <feature.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-sm leading-7 text-foreground/60">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black/40 relative z-20">
         <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col items-center gap-3">
               <div className="flex gap-4 lg:hidden mb-4">
                  <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground/70 hover:text-primary hover:scale-110 transition-all shadow-lg hover:border-primary/30">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground/70 hover:text-primary hover:scale-110 transition-all shadow-lg hover:border-primary/30">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground/70 hover:text-primary hover:scale-110 transition-all shadow-lg hover:border-primary/30">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  </a>
               </div>
               <div className="flex items-center gap-3">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <span className="font-bold text-xl tracking-tight text-foreground/90">Faculty Diary</span>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default Landing;
