import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, GraduationCap, Clock } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';

const Dashboard = () => {
  const { user } = useAuthStore();
  const [schedule, setSchedule] = useState([]);
  const [remarks, setRemarks] = useState([]);
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({
    classesToday: 0,
    pendingRemarks: 0,
    researchProgress: 0
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const scheduleRes = await api.get(`/api/schedule/${user._id}`);
        setSchedule(scheduleRes.data);

        const remarksRes = await api.get(`/api/remarks/${user._id}`);
        setRemarks(remarksRes.data);

        // Fetch events
        try {
          const eventsRes = await api.get('/api/calendar/events');
          const upcoming = eventsRes.data
            .filter(e => e.date && new Date(e.date) >= new Date(new Date().setHours(0,0,0,0)))
            .sort((a,b) => new Date(a.date) - new Date(b.date))
            .slice(0, 3);
          setEvents(upcoming);
        } catch (e) {
          console.error('Events failed to load:', e);
        }

        // Simple calculation for stats
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const todayStr = days[new Date().getDay()];
        const todayClasses = scheduleRes.data.filter(s => s.day === todayStr);

        setStats({
          classesToday: todayClasses.length,
          pendingRemarks: Math.max(0, todayClasses.length - remarksRes.data.filter(r => new Date(r.date).toDateString() === new Date().toDateString()).length),
          researchProgress: 90// Dummy for now
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };
    fetchDashboardData();
  }, [user._id]);

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayStr = days[new Date().getDay()];
  const todayClasses = schedule.filter(s => s.day === todayStr).sort((a,b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
         <div>
           <h1 className="text-3xl font-bold tracking-tight">Welcome, {user?.name.split(' ')[0]}!</h1>
           <p className="text-muted-foreground mt-1">Here is what's happening today.</p>
         </div>
         <div className="text-right hidden sm:block">
           <p className="text-sm font-medium text-muted-foreground">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
         </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Clock className="w-16 h-16" />
           </div>
           <p className="text-sm font-medium text-muted-foreground mb-1">Classes Today</p>
           <h3 className="text-4xl font-extrabold">{stats.classesToday}</h3>
           <div className="mt-4 flex items-center text-sm text-primary">
              <Link to="/schedule" className="bg-primary/10 hover:bg-primary/20 transition-colors px-2 py-1 rounded-md cursor-pointer">View detailed schedule</Link>
           </div>
        </div>

        <div className="glass rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <BookOpen className="w-16 h-16 text-accent" />
           </div>
           <p className="text-sm font-medium text-muted-foreground mb-1">Pending Remarks</p>
           <h3 className="text-4xl font-extrabold text-accent">{stats.pendingRemarks}</h3>
           <div className="mt-4 flex items-center text-sm text-accent">
              <Link to="/remarks" className="bg-accent/10 hover:bg-accent/20 transition-colors px-2 py-1 rounded-md cursor-pointer">Add remarks now</Link>
           </div>
        </div>

        <div className="glass rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <GraduationCap className="w-16 h-16 text-green-500" />
           </div>
           <p className="text-sm font-medium text-muted-foreground mb-1">Research Progress</p>
           <h3 className="text-4xl font-extrabold text-green-500">{stats.researchProgress}%</h3>
           <div className="mt-4 w-full bg-border rounded-full h-2">
               <div className="bg-green-500 h-2 rounded-full" style={{ width: `${stats.researchProgress}%` }}></div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Today's Schedule */}
         <div className="glass rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
               <CheckCircle className="w-5 h-5 text-primary" /> Today's Timeline
            </h3>
            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
               
               {/* Dynamic schedule items */}
               {todayClasses.length === 0 ? (
                 <div className="text-sm text-foreground/50 text-center py-6 bg-secondary/20 rounded-xl relative z-10 w-full mt-4">
                    No classes scheduled for today. Enjoy your free time!
                 </div>
               ) : todayClasses.map((item, i) => (
               <div key={item._id || i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                   <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-gradient-to-tr from-primary to-accent text-white shrink-0 relative z-10 mx-auto shadow-lg shadow-primary/30 transition-transform group-hover:scale-110">
                      <BookOpen className="w-4 h-4" />
                   </div>
                   <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl backdrop-blur-md bg-gradient-to-br from-primary/10 to-accent/10 hover:from-primary/20 hover:to-accent/20 border border-primary/20 hover:border-primary/50 shadow-lg shadow-primary/5 transition-all">
                       <div className="flex items-center justify-between space-x-2 mb-1">
                           <div className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent line-clamp-1 break-all">{item.subject}</div>
                           <time className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary shrink-0">{item.startTime}</time>
                       </div>
                       <div className="text-sm font-medium text-foreground/80">Room {item.roomNo} • Section {item.classSection}</div>
                   </div>
               </div>
               ))}

            </div>
         </div>

          {/* Activity/Calendar Preview */}
          <div className="glass rounded-2xl p-6">
             <h3 className="text-xl font-semibold mb-6 flex items-center justify-between">
               <span>Upcoming Events</span>
               <span className="text-sm font-medium text-primary cursor-pointer hover:underline">View All</span>
             </h3>
             <div className="space-y-3">
                {events.length === 0 ? (
                  <div className="text-sm text-muted-foreground text-center p-6 border-2 border-dashed border-border rounded-xl">No upcoming events scheduled</div>
                ) : events.map((event, idx) => {
                  const evDate = new Date(event.date);
                  const today = new Date();
                  const tomorrow = new Date(today);
                  tomorrow.setDate(tomorrow.getDate() + 1);
                  
                  let dateLabel = evDate.toLocaleDateString();
                  if (evDate.toDateString() === today.toDateString()) dateLabel = 'Today';
                  else if (evDate.toDateString() === tomorrow.toDateString()) dateLabel = 'Tomorrow';
                  else {
                    const diffTime = evDate - today;
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    if (diffDays < 7) {
                      dateLabel = evDate.toLocaleDateString('en-US', { weekday: 'long' });
                    } else {
                      dateLabel = evDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    }
                  }

                  // Alternate colors for aesthetic variance
                  const isAccent = idx % 2 !== 0;

                  return (
                    <div key={event._id} className={`p-4 rounded-xl ${isAccent ? 'bg-accent/5 border border-accent/20 hover:border-accent/50' : 'bg-primary/5 border border-primary/20 hover:border-primary/50'} text-primary-foreground transition-all cursor-default`}>
                       <div className={`text-xs font-semibold uppercase tracking-wider ${isAccent ? 'text-accent' : 'text-primary'} mb-1`}>{dateLabel} • {event.category}</div>
                       <div className="font-medium text-foreground">{event.title}</div>
                       {event.description && <div className="text-sm text-muted-foreground mt-1">{event.description}</div>}
                    </div>
                  );
                })}
             </div>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
