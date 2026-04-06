import React, { useState, useEffect } from 'react';
import { Plus, Search, ExternalLink, Trash2, BookOpen, Link as LinkIcon, FileText, Video } from 'lucide-react';
import api from '../lib/axios';
import { useAuthStore } from '../store/authStore';

const Resources = () => {
  const { user } = useAuthStore();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    link: '',
    category: 'Link',
    tags: '',
  });

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const res = await api.get('/api/resources');
      setResources(res.data);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const tagsArray = formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : [];
      await api.post('/api/resources', { ...formData, tags: tagsArray });
      setIsModalOpen(false);
      setFormData({ title: '', description: '', link: '', category: 'Link', tags: '' });
      fetchResources();
    } catch (error) {
      console.error('Error creating resource:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      try {
        await api.delete(`/api/resources/${id}`);
        fetchResources();
      } catch (error) {
        console.error('Error deleting resource:', error);
      }
    }
  };

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    res.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    res.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Link': return <LinkIcon className="w-5 h-5" />;
      case 'Document': return <FileText className="w-5 h-5" />;
      case 'Video': return <Video className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Resources</h1>
          <p className="text-muted-foreground mt-1">Share and access teaching materials, research papers, and useful links.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4" /> Add Resource
        </button>
      </header>

      {/* Stats & Search */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-3 relative">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
           <input 
              type="text" 
              placeholder="Search resources by title, category, or tags..."
              className="w-full bg-secondary/50 border border-border rounded-xl pl-11 pr-4 py-3 focus:border-primary outline-none transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
        <div className="glass px-4 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium">
           <span className="text-primary">{filteredResources.length}</span> Resources Found
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div key={resource._id} className="glass rounded-2xl p-6 flex flex-col group hover:-translate-y-1 transition-all border border-white/5 hover:border-primary/20">
               <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl bg-primary/10 text-primary`}>
                      {getCategoryIcon(resource.category)}
                  </div>
                  <button 
                    onClick={() => handleDelete(resource._id)} 
                    className="group/delete flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all border border-transparent hover:border-red-500/20"
                  >
                     <Trash2 className="w-3.5 h-3.5" />
                     <span className="opacity-0 group-hover/delete:opacity-100 transition-opacity">Delete</span>
                  </button>
               </div>

               <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{resource.title}</h3>
               <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">
                 {resource.description || 'No description provided.'}
               </p>

               <div className="flex flex-wrap gap-2 mb-6">
                  {resource.tags.map(tag => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary border border-border text-foreground/70 uppercase tracking-wider font-semibold">
                      {tag}
                    </span>
                  ))}
               </div>

               <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                     <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                        {resource.facultyId?.name?.charAt(0)}
                     </div>
                     <span className="text-xs font-medium text-muted-foreground">{resource.facultyId?.name}</span>
                  </div>
                  <a 
                    href={resource.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                  >
                    View Resource <ExternalLink className="w-3 h-3" />
                  </a>
               </div>
            </div>
          ))}
          {filteredResources.length === 0 && (
             <div className="col-span-full py-20 text-center glass rounded-3xl">
                <p className="text-muted-foreground">No resources found matching your search.</p>
             </div>
          )}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
           <div className="glass rounded-3xl p-6 md:p-8 w-full max-w-lg overflow-y-auto max-h-[90vh]">
              <h2 className="text-2xl font-bold mb-6">Add New Resource</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Resource Title</label>
                    <input 
                       type="text" required placeholder="e.g. CS101 Lecture Notes"
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                       value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                    />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Category</label>
                       <select 
                          className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                          value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
                       >
                          {['Document', 'Link', 'Video', 'Textbook', 'Research Paper', 'Other'].map(cat => (
                             <option key={cat} value={cat} className="bg-background">{cat}</option>
                          ))}
                       </select>
                    </div>
                    <div>
                        <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Tags (Comma separated)</label>
                        <input 
                           type="text" placeholder="AI, ML, Python"
                           className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                           value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})}
                        />
                    </div>
                 </div>
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Resource Link (URL)</label>
                    <input 
                       type="url" required placeholder="https://..."
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm"
                       value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Description</label>
                    <textarea 
                       rows="3" placeholder="Briefly describe what this resource is for..."
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-2.5 focus:border-primary outline-none focus:ring-1 focus:ring-primary text-sm resize-none"
                       value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                 </div>
                 <div className="flex justify-end gap-3 mt-6">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-secondary/80 transition-colors">Cancel</button>
                    <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold shadow-lg shadow-primary/20 transition-transform active:scale-95">Share Resource</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Resources;
