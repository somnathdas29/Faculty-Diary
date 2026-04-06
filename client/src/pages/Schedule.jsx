import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Calendar, MapPin, Clock } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';

const Schedule = () => {
  const { user } = useAuthStore();
  const [scheduleData, setScheduleData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    day: 'Monday',
    startTime: '',
    endTime: '',
    subject: '',
    classSection: '',
    roomNo: ''
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  useEffect(() => {
    fetchSchedule();
  }, [user._id]);

  const fetchSchedule = async () => {
    try {
      const res = await api.get(`/api/schedule/${user._id}`);
      setScheduleData(res.data);
    } catch (error) {
      console.error('Error fetching schedule:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData._id) {
        await api.put(`/api/schedule/${formData._id}`, formData);
      } else {
        await api.post('/api/schedule/add', formData);
      }
      setIsModalOpen(false);
      setFormData({ day: 'Monday', startTime: '', endTime: '', subject: '', classSection: '', roomNo: '' });
      fetchSchedule();
    } catch (error) {
      console.error('Error saving schedule:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/schedule/${id}`);
      fetchSchedule();
    } catch (error) {
      console.error('Error deleting schedule:', error);
    }
  };

  const openEditModal = (slot) => {
    setFormData(slot);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Timetable Manager</h1>
          <p className="text-muted-foreground mt-1">Manage your weekly schedule and class slots.</p>
        </div>
        <button 
          onClick={() => {
             setFormData({ day: 'Monday', startTime: '', endTime: '', subject: '', classSection: '', roomNo: '' });
             setIsModalOpen(true);
          }}
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4" /> Add Slot
        </button>
      </header>

      {/* Weekly View Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
         {days.map(day => {
            const daySlots = scheduleData.filter(slot => slot.day === day).sort((a,b) => a.startTime.localeCompare(b.startTime));
            return (
              <div key={day} className="glass rounded-2xl p-5 border-t-4 border-t-primary/80">
                 <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-primary">
                    <Calendar className="w-5 h-5" /> {day}
                 </h2>
                 <div className="space-y-3">
                    {daySlots.length === 0 ? (
                       <p className="text-sm text-muted-foreground italic p-4 text-center border border-dashed rounded-xl border-border">Free Day</p>
                    ) : (
                       daySlots.map(slot => (
                          <div key={slot._id} className="p-4 rounded-xl bg-secondary border border-border hover:border-primary/30 transition-colors group relative overflow-hidden">
                             <div className="absolute right-3 top-3 flex gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => openEditModal(slot)} className="text-blue-400 hover:text-blue-300 bg-blue-400/10 p-1.5 rounded-lg"><Edit2 className="w-3.5 h-3.5" /></button>
                                <button onClick={() => handleDelete(slot._id)} className="text-red-400 hover:text-red-300 bg-red-400/10 p-1.5 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                             </div>
                             <h4 className="font-bold text-foreground pr-16 truncate">{slot.subject}</h4>
                             <div className="text-sm text-muted-foreground mt-1 mb-2">Sec: {slot.classSection}</div>
                             <div className="flex gap-4 text-xs font-medium text-foreground/70">
                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {slot.startTime} - {slot.endTime}</span>
                                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Room {slot.roomNo}</span>
                             </div>
                          </div>
                       ))
                    )}
                 </div>
              </div>
            )
         })}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
           <div className="glass rounded-3xl p-6 md:p-8 w-full max-w-lg relative border-2 border-primary/20 hover:border-primary/50 transition-colors">
              <h2 className="text-2xl font-bold mb-6">{formData._id ? 'Edit' : 'Add'} Schedule Slot</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Day</label>
                       <select 
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
                          value={formData.day} onChange={e => setFormData({...formData, day: e.target.value})} required
                       >
                         {days.map(d => <option key={d} value={d} className="bg-background">{d}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Room No</label>
                       <input 
                         type="text" required placeholder="e.g. 304"
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.roomNo} onChange={e => setFormData({...formData, roomNo: e.target.value})}
                       />
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Start Time</label>
                       <input 
                         type="time" required
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})}
                       />
                    </div>
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">End Time</label>
                       <input 
                         type="time" required
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Subject</label>
                       <input 
                         type="text" required placeholder="e.g. Computer Networks"
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})}
                       />
                    </div>
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Class/Section</label>
                       <input 
                         type="text" required placeholder="e.g. CS-A"
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.classSection} onChange={e => setFormData({...formData, classSection: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="flex justify-end gap-3 mt-8">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-secondary/80 transition-colors">Cancel</button>
                    <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold shadow-lg shadow-primary/20 transition-transform active:scale-95">Save Slot</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;
