import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { LayoutDashboard, Calendar, ClipboardList, GraduationCap, Settings, LogOut, Sun, Moon, Library } from 'lucide-react';

const MainLayout = () => {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const navItems = user?.role === 'admin' ? [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Faculty', path: '/admin/faculty', icon: GraduationCap },
    { name: 'Calendar', path: '/admin/calendar', icon: Calendar },
  ] : [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Schedule', path: '/schedule', icon: Calendar },
    { name: 'Remarks', path: '/remarks', icon: ClipboardList },
    { name: 'Research', path: '/research', icon: GraduationCap },
    { name: 'Resources', path: '/resources', icon: Library },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
  ];

  return (
    <div className="flex h-screen mesh-bg">
      {/* Mobile Top Header */}
      <div className="md:hidden fixed top-0 w-full glass z-50 px-4 py-3 flex items-center justify-between border-b border-border">
        <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Faculty Diary {user?.role === 'admin' && <span className="text-[10px] text-muted-foreground align-top tracking-widest hidden sm:inline">ADMIN</span>}
        </h2>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-full bg-secondary text-foreground shrink-0 outline-none">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={handleLogout} className="p-2 rounded-full bg-red-500/10 text-red-500 shrink-0 outline-none">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sidebar (Desktop) */}
      <aside className="w-64 glass m-4 rounded-3xl flex flex-col hidden md:flex overflow-hidden">
        <div className="p-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Faculty Diary
          </h2>
          <p className="text-sm text-muted-foreground mt-1">{user?.role === 'admin' ? 'Admin Portal' : 'Faculty Portal'}</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-foreground/70 hover:bg-secondary/80 hover:text-foreground'
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? 'text-primary' : ''}`} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 mt-auto">
          <Link to="/profile" className="flex items-center gap-3 px-4 py-3 bg-secondary hover:bg-secondary/80 rounded-2xl mb-4 border border-border transition-colors group">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold group-hover:scale-110 transition-transform">
              {user?.name?.charAt(0)}
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.department}</p>
            </div>
            <Settings className="w-4 h-4 text-muted-foreground group-hover:rotate-90 transition-transform" />
          </Link>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <button 
              onClick={toggleTheme}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-secondary hover:bg-secondary/80 rounded-xl transition-colors text-xs font-semibold"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl transition-colors text-xs font-semibold"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden pt-20 md:pt-4 py-4 px-4 md:pl-0 pb-24 md:pb-4">
        <div className="flex-1 overflow-y-auto glass rounded-3xl p-4 md:p-10 relative">
           <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full glass border-t border-border z-50 flex items-center justify-start overflow-x-auto no-scrollbar px-2 py-3 pb-safe">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all min-w-[4rem] flex-1 shrink-0 ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div className={`p-1 rounded-full ${isActive ? 'bg-primary/20' : ''}`}>
                 <item.icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] sm:text-xs font-medium leading-none truncate max-w-full text-center">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default MainLayout;
