import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';
import { Plus, CheckCircle, Circle, Link as LinkIcon, FileText, Calendar as CalendarIcon, Target } from 'lucide-react';

const Research = () => {
  const { user } = useAuthStore();
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeProjectForMilestone, setActiveProjectForMilestone] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    domain: '',
    startDate: new Date().toISOString().split('T')[0],
    mentor: '',
    documentLink: ''
  });

  const [milestoneData, setMilestoneData] = useState({
     title: '',
     date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchProjects();
  }, [user._id]);

  const fetchProjects = async () => {
    try {
      const res = await api.get(`/api/research/${user._id}`);
      setProjects(res.data);
    } catch (error) {
       console.error(error);
    }
  };

  const handleSubmitProject = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/research/add', formData);
      setIsModalOpen(false);
      setFormData({ title: '', domain: '', startDate: new Date().toISOString().split('T')[0], mentor: '', documentLink: '' });
      fetchProjects();
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const handleAddMilestone = async (e) => {
      e.preventDefault();
      try {
        await api.put(`/api/research/${activeProjectForMilestone}/milestone`, milestoneData);
        setActiveProjectForMilestone(null);
        setMilestoneData({ title: '', date: new Date().toISOString().split('T')[0] });
        fetchProjects();
      } catch (error) {
        console.error('Error saving milestone:', error);
      }
  };

  const toggleMilestone = async (projectId, milestoneId, currentStatus) => {
      try {
          await api.put(`/api/research/${projectId}/milestone`, { milestoneId, completed: !currentStatus });
          fetchProjects();
      } catch(error) {
          console.error(error);
      }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Research Tracker</h1>
          <p className="text-muted-foreground mt-1">Manage methodologies, milestones, and project publications.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4" /> New Project
        </button>
      </header>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
         {projects.length === 0 ? (
            <div className="col-span-full py-16 text-center text-muted-foreground border border-dashed border-border rounded-2xl glass">
               <FileText className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p className="text-lg font-medium">No research projects yet.</p>
               <p className="text-sm opacity-80 mt-1">Start tracking your academic publications and studies.</p>
            </div>
         ) : projects.map(project => {
            const completedMilestones = project.milestones.filter(m => m.completed).length;
            const progress = project.milestones.length === 0 ? 0 : Math.round((completedMilestones / project.milestones.length) * 100);
            
            return (
              <div key={project._id} className="glass rounded-3xl p-6 relative overflow-hidden flex flex-col">
                 <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                     <Target className="w-32 h-32" />
                 </div>
                 
                 <div className="flex justify-between items-start mb-6 relative z-10">
                     <div className="pr-4">
                        <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-lg mb-3 ${project.status === 'Published' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : project.status === 'Ongoing' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'}`}>
                           {project.status === 'Ongoing' ? '🟡 Ongoing' : project.status === 'Published' ? '🟢 Published' : '🔵 Under Review'}
                        </span>
                        <h2 className="text-2xl font-bold leading-tight">{project.title}</h2>
                        <p className="text-primary font-medium mt-1">{project.domain}</p>
                     </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4 mb-8 text-sm text-muted-foreground relative z-10">
                     <div className="flex items-center gap-2 bg-secondary p-3 rounded-xl border border-border">
                        <CalendarIcon className="w-4 h-4 text-primary" />
                        <div>
                            <p className="text-[10px] uppercase font-bold tracking-wider opacity-60">Started</p>
                            <p className="text-foreground font-medium">{new Date(project.startDate).toLocaleDateString()}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-2 bg-secondary p-3 rounded-xl border border-border">
                        <Users className="w-4 h-4 text-accent" />
                        <div>
                            <p className="text-[10px] uppercase font-bold tracking-wider opacity-60">Mentor</p>
                            <p className="text-foreground font-medium">{project.mentor || 'Independent'}</p>
                        </div>
                     </div>
                 </div>

                 <div className="mt-auto relative z-10 space-y-4">
                     <div>
                        <div className="flex justify-between items-end mb-2">
                           <h4 className="font-semibold text-sm">Milestones</h4>
                           <span className="text-xs font-bold text-primary">{progress}% Complete</span>
                        </div>
                        <div className="w-full bg-black/40 rounded-full h-2.5 shadow-inner overflow-hidden border border-border">
                           <div className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%` }}></div>
                        </div>
                     </div>

                     <div className="space-y-2 bg-secondary rounded-2xl p-4 border border-border mt-4">
                        {project.milestones.map(milestone => (
                           <div key={milestone._id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 hover:bg-secondary rounded-xl transition-colors cursor-pointer group" onClick={() => toggleMilestone(project._id, milestone._id, milestone.completed)}>
                              <div className="flex items-center gap-3">
                                 {milestone.completed ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                                 ) : (
                                    <Circle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                                 )}
                                 <span className={`text-sm font-medium ${milestone.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>{milestone.title}</span>
                              </div>
                              <span className="text-xs text-muted-foreground ml-8 sm:ml-0 font-medium">{new Date(milestone.date).toLocaleDateString()}</span>
                           </div>
                        ))}
                        {project.milestones.length === 0 && <p className="text-xs text-center text-muted-foreground py-2">No milestones set. Add one below.</p>}

                        {/* Add Milestone Inline */}
                        {activeProjectForMilestone === project._id ? (
                           <form onSubmit={handleAddMilestone} className="flex items-center gap-2 mt-3 animate-in fade-in">
                              <input type="text" placeholder="Milestone Name" className="flex-1 bg-black/30 border border-border rounded-lg px-3 py-1.5 text-xs outline-none focus:border-primary" value={milestoneData.title} onChange={e => setMilestoneData({...milestoneData, title: e.target.value})} required />
                              <button type="submit" className="bg-primary/20 text-primary hover:bg-primary hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">Add</button>
                              <button type="button" onClick={() => setActiveProjectForMilestone(null)} className="text-muted-foreground hover:text-foreground text-xs px-2">Cancel</button>
                           </form>
                        ) : (
                           <button onClick={() => setActiveProjectForMilestone(project._id)} className="w-full mt-2 py-2 text-xs font-semibold text-primary hover:bg-primary/10 rounded-xl transition-colors flex items-center justify-center gap-1 border border-dashed border-primary/20">
                              <Plus className="w-3.5 h-3.5" /> Add Milestone
                           </button>
                        )}
                     </div>

                     {project.documentLink && (
                        <a href={project.documentLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors mt-2 font-medium bg-primary/10 px-4 py-2 rounded-xl">
                           <LinkIcon className="w-4 h-4" /> View Associated Documents
                        </a>
                     )}
                 </div>
              </div>
            )
         })}
      </div>

      {/* Add Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
           <div className="glass rounded-3xl p-6 md:p-8 w-full max-w-lg relative border-2 border-primary/20 hover:border-primary/50 transition-colors">
              <h2 className="text-2xl font-bold mb-6">New Research Project</h2>
              
              <form onSubmit={handleSubmitProject} className="space-y-4">
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Project Title</label>
                    <input 
                       type="text" required placeholder="e.g. AI Optimization in Robotics"
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                       value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                    />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Domain/Field</label>
                       <input 
                         type="text" required placeholder="e.g. Machine Learning"
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.domain} onChange={e => setFormData({...formData, domain: e.target.value})}
                       />
                    </div>
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Mentor/Guide (Optional)</label>
                       <input 
                         type="text" placeholder="e.g. Dr. Smith"
                         className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                         value={formData.mentor} onChange={e => setFormData({...formData, mentor: e.target.value})}
                       />
                    </div>
                 </div>

                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Start Date</label>
                    <input 
                      type="date" required
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                      value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})}
                    />
                 </div>
                 
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-1 block"><LinkIcon className="w-3.5 h-3.5"/> Document Link</label>
                    <input 
                       type="url" placeholder="Google Drive, Dropbox, or Paper URL"
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                       value={formData.documentLink} onChange={e => setFormData({...formData, documentLink: e.target.value})}
                    />
                 </div>

                 <div className="flex justify-end gap-3 mt-8">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-secondary/80 transition-colors">Cancel</button>
                    <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold shadow-lg shadow-primary/20 transition-transform active:scale-95 text-primary-foreground">Create Project</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

// Also needed to fake Users import missing
import { Users } from 'lucide-react';

export default Research;
