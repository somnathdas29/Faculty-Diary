import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';
import { Plus, Search, Filter, ClipboardCheck, Book, Users, MessageSquare, Pencil, Trash2 } from 'lucide-react';

const Remarks = () => {
  const { user } = useAuthStore();
  const [remarks, setRemarks] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRemarkId, setEditingRemarkId] = useState(null);
  const [filterDate, setFilterDate] = useState('');
  
  const [formData, setFormData] = useState({
    scheduleId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Conducted',
    topicsCovered: '',
    attendanceCount: '',
    notes: ''
  });

  useEffect(() => {
    fetchSchedules();
    fetchRemarks();
  }, [user._id]);

  useEffect(() => {
    if (filterDate) {
      fetchFilteredRemarks();
    } else {
      fetchRemarks();
    }
  }, [filterDate]);

  const fetchSchedules = async () => {
    try {
      const res = await api.get(`/api/schedule/${user._id}`);
      setSchedules(res.data);
    } catch (error) {
       console.error(error);
    }
  };

  const fetchRemarks = async () => {
    try {
      const res = await api.get(`/api/remarks/${user._id}`);
      setRemarks(res.data.sort((a,b) => new Date(b.date) - new Date(a.date)));
    } catch (error) {
       console.error(error);
    }
  };

  const fetchFilteredRemarks = async () => {
    try {
       const res = await api.get(`/api/remarks/filter?date=${filterDate}`);
       setRemarks(res.data.sort((a,b) => new Date(b.date) - new Date(a.date)));
    } catch (error) {
       console.error(error);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRemarkId) {
        await api.put(`/api/remarks/${editingRemarkId}`, formData);
      } else {
        await api.post('/api/remarks/add', formData);
      }
      setIsModalOpen(false);
      setEditingRemarkId(null);
      setFormData({ scheduleId: '', date: new Date().toISOString().split('T')[0], status: 'Conducted', topicsCovered: '', attendanceCount: '', notes: '' });
      fetchRemarks();
    } catch (error) {
      console.error('Error saving remark:', error);
    }
  };

  const handleEdit = (remark) => {
    setFormData({
      scheduleId: remark.scheduleId?._id || '',
      date: new Date(remark.date).toISOString().split('T')[0],
      status: remark.status,
      topicsCovered: remark.topicsCovered,
      attendanceCount: remark.attendanceCount,
      notes: remark.notes || ''
    });
    setEditingRemarkId(remark._id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this remark?')) {
      try {
        await api.delete(`/api/remarks/${id}`);
        fetchRemarks();
      } catch (error) {
        console.error('Error deleting remark:', error);
      }
    }
  };

  // Helper to get subjects for the selected date's day of week
  const getRelevantSchedules = () => {
     if (!formData.date) return schedules;
     const dayOfWeek = new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long' });
     return schedules.filter(s => s.day === dayOfWeek);
  };

  const relevantSchedules = getRelevantSchedules();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Class Remarks</h1>
          <p className="text-muted-foreground mt-1">Log your daily class activities and track attendance.</p>
        </div>
        <button 
          onClick={() => {
            setEditingRemarkId(null);
            setFormData({ scheduleId: '', date: new Date().toISOString().split('T')[0], status: 'Conducted', topicsCovered: '', attendanceCount: '', notes: '' });
            setIsModalOpen(true);
          }}
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4" /> Log Remark
        </button>
      </header>

      {/* Filters */}
      <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-4">
         <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
               type="text" 
               placeholder="Search topics or subjects..." 
               className="w-full bg-secondary border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
         </div>
         <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
               type="date" 
               value={filterDate}
               onChange={(e) => setFilterDate(e.target.value)}
               className="bg-secondary border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
         </div>
         {filterDate && (
             <button onClick={() => setFilterDate('')} className="text-sm text-primary hover:underline px-2">Clear</button>
         )}
      </div>

      {/* Remarks List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
         {remarks.length === 0 ? (
            <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed border-border rounded-2xl">
               No remarks found. Start logging your classes!
            </div>
         ) : remarks.map(remark => (
            <div key={remark._id} className="glass rounded-2xl p-6 border-t-4 hover:-translate-y-1 transition-transform" style={{ borderTopColor: remark.status === 'Conducted' ? '#22c55e' : remark.status === 'Cancelled' ? '#ef4444' : '#eab308' }}>
               <div className="flex justify-between items-start mb-4">
                  <div>
                     <span className={`text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide ${remark.status === 'Conducted' ? 'bg-green-500/10 text-green-500' : remark.status === 'Cancelled' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                        {remark.status}
                     </span>
                     <div className="text-xs text-muted-foreground mt-2">{new Date(remark.date).toLocaleDateString()}</div>
                  </div>
                  <div className="flex items-center space-x-1">
                     <button onClick={() => handleEdit(remark)} className="p-1.5 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                     </button>
                     <button onClick={() => handleDelete(remark._id)} className="p-1.5 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                     </button>
                  </div>
               </div>
               
               <h3 className="text-lg font-bold text-foreground mb-1">{remark.scheduleId?.subject || 'Unknown Subject'}</h3>
               <p className="text-sm text-foreground/80 mb-4 line-clamp-2">{remark.topicsCovered}</p>
               
               <div className="flex gap-4 border-t border-border pt-4 mt-auto">
                   <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      {remark.attendanceCount} Present
                   </div>
                   {remark.notes && (
                      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground" title={remark.notes}>
                         <MessageSquare className="w-4 h-4 text-accent" />
                         Note attached
                      </div>
                   )}
               </div>
            </div>
         ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
           <div className="glass rounded-3xl p-6 md:p-8 w-full max-w-lg relative border-2 border-primary/20 hover:border-primary/50 transition-colors">
              <h2 className="text-2xl font-bold mb-6">{editingRemarkId ? 'Edit Class Remark' : 'Log Class Remark'}</h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Date</label>
                       <input 
                         type="date" required
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})}
                       />
                    </div>
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Status</label>
                       <select 
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                          value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} required
                       >
                          <option value="Conducted" className="bg-background">Conducted</option>
                          <option value="Cancelled" className="bg-background">Cancelled</option>
                          <option value="Extra" className="bg-background">Extra Class</option>
                       </select>
                    </div>
                 </div>

                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Select Class Slot</label>
                    <select 
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                       value={formData.scheduleId} onChange={e => setFormData({...formData, scheduleId: e.target.value})} required
                    >
                       <option value="" disabled className="bg-background">-- Select a class --</option>
                       {relevantSchedules.map(s => (
                          <option key={s._id} value={s._id} className="bg-background">
                            {s.subject} ({s.classSection}) - {s.startTime}
                          </option>
                       ))}
                       {relevantSchedules.length === 0 && (
                          <option disabled className="bg-background">No classes scheduled for this day</option>
                       )}
                    </select>
                 </div>
                 
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-1 block"><Book className="w-3.5 h-3.5"/> Topics Covered</label>
                    <input 
                       type="text" required placeholder="e.g. Introduction to OSI Model"
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                       value={formData.topicsCovered} onChange={e => setFormData({...formData, topicsCovered: e.target.value})}
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-1">
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-1 block"><Users className="w-3.5 h-3.5"/> Attendance</label>
                       <input 
                         type="number" required placeholder="Count" min="0"
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.attendanceCount} onChange={e => setFormData({...formData, attendanceCount: e.target.value})}
                       />
                    </div>
                 </div>

                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Additional Notes</label>
                    <textarea 
                       rows="2" placeholder="Any behavioral observations or issues..."
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm resize-none border-border"
                       value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}
                    />
                 </div>

                 <div className="flex justify-end gap-3 mt-8">
                    <button type="button" onClick={() => {setIsModalOpen(false); setEditingRemarkId(null);}} className="px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-secondary/80 transition-colors">Cancel</button>
                    <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold shadow-lg shadow-primary/20 transition-transform active:scale-95 text-primary-foreground">
                       {editingRemarkId ? 'Update Remark' : 'Save Remark'}
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Remarks;
