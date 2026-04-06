import React, { useState } from 'react';
import { User as UserIcon, Mail, Building, Briefcase, Lock, Save, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../lib/axios';
import { useAuthStore } from '../store/authStore';

const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || '',
    designation: user?.designation || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await api.put('/api/faculty/profile', profileData);
      setUser(res.data);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error updating profile' });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return setMessage({ type: 'error', text: 'New passwords do not match' });
    }
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await api.put('/api/faculty/password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      setMessage({ type: 'success', text: 'Password changed successfully!' });
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error changing password' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Account Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your personal information and security preferences.</p>
      </header>

      {message.text && (
        <div className={`p-4 rounded-2xl flex items-center gap-3 animate-in zoom-in duration-300 ${
          message.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
        }`}>
          {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <p className="text-sm font-medium">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Profile Card */}
        <div className="space-y-6">
           <div className="glass rounded-3xl p-8 text-center border border-white/5">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-primary/20">
                 {user?.name?.charAt(0)}
              </div>
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className="text-sm text-primary font-medium mt-1">{user?.designation}</p>
              <div className="mt-6 pt-6 border-t border-white/5 space-y-3">
                 <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                    <Building className="w-3 h-3" /> {user?.department}
                 </div>
                 <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground uppercase tracking-widest font-semibold">
                    <Briefcase className="w-3 h-3" /> ROLE: {user?.role}
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Forms */}
        <div className="md:col-span-2 space-y-8">
           {/* General Information */}
           <section className="glass rounded-3xl p-6 md:p-8 space-y-6 border border-white/5">
              <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <UserIcon className="w-5 h-5" />
                 </div>
                 <h3 className="text-lg font-bold">General Information</h3>
              </div>

              <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Full Name</label>
                    <input 
                       type="text" required
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                       value={profileData.name} onChange={e => setProfileData({...profileData, name: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Email Address</label>
                    <input 
                       type="email" required
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                       value={profileData.email} onChange={e => setProfileData({...profileData, email: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Department</label>
                    <input 
                       type="text" required
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                       value={profileData.department} onChange={e => setProfileData({...profileData, department: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Designation</label>
                    <input 
                       type="text" required
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                       value={profileData.designation} onChange={e => setProfileData({...profileData, designation: e.target.value})}
                    />
                 </div>
                 <div className="md:col-span-2 flex justify-end">
                    <button 
                       type="submit" disabled={loading}
                       className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-50"
                    >
                       <Save className="w-4 h-4" /> Save Changes
                    </button>
                 </div>
              </form>
           </section>

           {/* Security / Password */}
           <section className="glass rounded-3xl p-6 md:p-8 space-y-6 border border-white/5">
              <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-accent/10 rounded-lg text-accent">
                    <Lock className="w-5 h-5" />
                 </div>
                 <h3 className="text-lg font-bold">Security & Password</h3>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-6">
                 <div>
                    <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Current Password</label>
                    <input 
                       type="password" required
                       className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                       value={passwordData.currentPassword} onChange={e => setPasswordData({...passwordData, currentPassword: e.target.value})}
                    />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">New Password</label>
                        <input 
                           type="password" required
                           className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                           value={passwordData.newPassword} onChange={e => setPasswordData({...passwordData, newPassword: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">Confirm New Password</label>
                        <input 
                           type="password" required
                           className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors"
                           value={passwordData.confirmPassword} onChange={e => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                        />
                    </div>
                 </div>
                 <div className="flex justify-end">
                    <button 
                       type="submit" disabled={loading}
                       className="bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-accent/20 disabled:opacity-50"
                    >
                       <Lock className="w-4 h-4" /> Change Password
                    </button>
                 </div>
              </form>
           </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
