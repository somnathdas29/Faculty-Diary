import React, { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';
import { Plus, Calendar as CalendarIcon, Info } from 'lucide-react';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const CalendarView = () => {
  const { user } = useAuthStore();
  const [events, setEvents] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState('month');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isQuickAdd, setIsQuickAdd] = useState(false);
  const [formData, setFormData] = useState({
     title: '',
     date: new Date().toISOString().split('T')[0],
     endDate: new Date().toISOString().split('T')[0],
     category: 'Other',
     description: '',
     isPersonal: false,
  });

  useEffect(() => {
    fetchEvents();
  }, [user._id]);

  const fetchEvents = async () => {
    try {
      const res = await api.get('/api/calendar/events');
      const formattedEvents = res.data.map(event => {
         const start = new Date(event.date || Date.now());
         const end = event.endDate ? new Date(event.endDate) : new Date(start.getTime() + 60*60*1000);
         return {
           ...event,
           start: isNaN(start.getTime()) ? new Date() : start,
           end: isNaN(end.getTime()) ? new Date() : end
         };
      });
      setEvents(formattedEvents);
    } catch (error) {
       console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/calendar/add', formData);
      setIsModalOpen(false);
      setIsQuickAdd(false);
      setFormData({ title: '', date: new Date().toISOString().split('T')[0], endDate: new Date().toISOString().split('T')[0], category: 'Other', description: '', isPersonal: false });
      fetchEvents();
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  const eventStyleGetter = (event) => {
      let backgroundColor = 'hsl(var(--primary))'; // Default primary
      if (event.category === 'Holiday') backgroundColor = '#ef4444'; // Red
      if (event.category === 'Exam Date') backgroundColor = '#eab308'; // Yellow
      if (event.isPersonal) backgroundColor = 'hsl(var(--accent))'; // Accent for personal
      
      const style = {
          backgroundColor,
          borderRadius: '6px',
          opacity: 0.9,
          color: 'white',
          border: '0px',
          display: 'block',
          fontSize: '0.75rem',
          padding: '2px 6px',
          fontWeight: 'bold',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      };
      return { style };
  };

  const handleSelectEvent = (event) => {
     console.log('User clicked event:', event.title);
  };

  const formatDateToLocal = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleSelectSlot = ({ start, end }) => {
    // Determine the safe local date strings without UTC shift bugs
    const startDateStr = formatDateToLocal(start);
    // React Big Calendar end dates are exclusive, so we subtract 1ms to get inclusive UI end-date
    const inclusiveEnd = new Date(end.getTime() - 1);
    const endDateStr = formatDateToLocal(inclusiveEnd);

    setFormData({
       title: '',
       date: startDateStr,
       endDate: endDateStr,
       category: 'Other',
       description: '',
       isPersonal: !isAdmin, // Default quick-adds to personal unless admin explicitly intervenes
    });
    setIsQuickAdd(true);
    setIsModalOpen(true);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-[calc(100vh-8rem)] flex flex-col">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Calendar</h1>
          <p className="text-muted-foreground mt-1">College events, holidays, and personal schedules.</p>
        </div>
        <button 
          onClick={() => { setIsQuickAdd(false); setIsModalOpen(true); }}
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4" /> Add Event
        </button>
      </header>

      {/* Calendar Area */}
      <div className="glass rounded-3xl p-4 md:p-6 flex-1 flex flex-col min-h-[600px]">
         {/* Custom CSS overrides for React Big Calendar to match dark theme */}
         <style>{`
            .rbc-calendar { font-family: inherit; }
            .rbc-header { padding: 10px 0; font-weight: 600; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em; border-bottom: 2px solid rgba(255,255,255,0.1) !important; color: hsl(var(--foreground)); }
            .rbc-month-view, .rbc-time-view, .rbc-agenda-view { border: 1px solid rgba(255,255,255,0.05) !important; border-radius: 16px; overflow: hidden; background: rgba(255,255,255,0.02); }
            .rbc-day-bg { border-left: 1px solid rgba(255,255,255,0.05) !important; }
            .rbc-month-row { border-top: 1px solid rgba(255,255,255,0.05) !important; }
            .rbc-off-range-bg { background: rgba(0,0,0,0.2) !important; }
            .rbc-today { background: rgba(124, 58, 237, 0.1) !important; border: 1px solid rgba(124, 58, 237, 0.4) !important; box-shadow: inset 0 0 20px rgba(124, 58, 237, 0.2) !important; position: relative; z-index: 10; }
            .rbc-date-cell { padding: 8px 10px !important; font-size: 0.875rem; font-weight: 500; color: hsl(var(--foreground)); }
            .rbc-off-range { color: hsl(var(--muted-foreground)); opacity: 0.5; }
            .rbc-event { padding: 4px 8px !important; border-radius: 8px !important; }
            .rbc-btn-group button { color: hsl(var(--foreground)) !important; border-color: rgba(255,255,255,0.1) !important; background: rgba(255,255,255,0.05) !important; transition: all 0.2s; }
            .rbc-btn-group button:hover { background: rgba(255,255,255,0.1) !important; }
            .rbc-btn-group button.rbc-active { background: hsl(var(--primary)) !important; color: white !important; border-color: hsl(var(--primary)) !important; }
            .rbc-toolbar button { font-weight: 600; border-radius: 8px; margin-right: 4px; }
            .rbc-toolbar-label { font-weight: 700; font-size: 1.25rem; color: hsl(var(--foreground)); }
            
            @media (max-width: 640px) {
               .rbc-toolbar { flex-direction: column; align-items: stretch; gap: 12px; margin-bottom: 12px !important; }
               .rbc-toolbar-label { font-size: 1.1rem; text-align: center; }
               .rbc-btn-group { display: flex; justify-content: center; width: 100%; margin-bottom: 8px; }
               .rbc-btn-group button { flex: 1; padding: 6px 0; font-size: 0.75rem; margin: 0; }
               .rbc-header { font-size: 0.6rem; padding: 6px 0; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; }
               .rbc-date-cell { font-size: 0.75rem; padding: 4px !important; }
               .rbc-event { font-size: 0.6rem !important; padding: 2px 4px !important; }
               .rbc-month-view { flex: 1 1 0; min-height: 400px; }
            }
         `}</style>
         
        <div className="flex-1 w-full rounded-xl">
           <div className="w-full h-[500px] md:h-[calc(100vh-14rem)]">
              <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: '100%', width: '100%' }}
                eventPropGetter={eventStyleGetter}
                views={['month', 'week', 'agenda']}
                date={currentDate}
                onNavigate={date => setCurrentDate(date)}
                view={currentView}
                onView={view => setCurrentView(view)}
                messages={{ agenda: 'Events' }}
                selectable
                onSelectSlot={handleSelectSlot}
                onSelectEvent={handleSelectEvent}
                popup
              />
           </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
           <div className="glass rounded-3xl p-6 md:p-8 w-full max-w-lg relative border-2 border-primary/20 hover:border-primary/50 transition-colors">
              <h2 className="text-2xl font-bold mb-6">Create Event</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Event Title</label>
                    <input 
                       type="text" required placeholder="e.g. Mid-Sem Exams"
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                       value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                    />
                 </div>
                 
                 {!isQuickAdd && (
                 <>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Start Date</label>
                       <input 
                         type="date" required
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})}
                       />
                    </div>
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">End Date</label>
                       <input 
                         type="date" required
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4 items-end">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Category</label>
                       <select 
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                          value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required
                       >
                          {['Holiday', 'Exam Date', 'Result Day', 'Faculty Meeting', 'Cultural Event', 'Semester Start', 'Semester End', 'Other'].map(cat => (
                             <option key={cat} value={cat} className="bg-background">{cat}</option>
                          ))}
                       </select>
                    </div>
                    
                    <div className="pb-2">
                       <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-border text-primary focus:ring-primary/20 bg-background" checked={formData.isPersonal} onChange={e => setFormData({...formData, isPersonal: e.target.checked})} />
                          <span className="text-sm font-medium">Personal Event</span>
                       </label>
                    </div>
                 </div>

                 {!formData.isPersonal && !isAdmin && (
                    <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 mt-2 text-xs">
                        <Info className="w-4 h-4 mt-0.5 shrink-0" />
                        <p>You can only create personal events. College-wide events require Admin access.</p>
                    </div>
                 )}
                 </>
                 )}

                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">{isQuickAdd ? 'Event Details' : 'Description'}</label>
                    <textarea 
                       rows="2" placeholder="Event details..."
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm resize-none"
                       value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                 </div>

                 <div className="flex justify-end gap-3 mt-8">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-secondary/80 transition-colors">Cancel</button>
                    <button type="submit" disabled={!formData.isPersonal && !isAdmin} className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold shadow-lg shadow-primary/20 transition-transform active:scale-95 text-primary-foreground disabled:opacity-50 disabled:pointer-events-none">Save Event</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;
