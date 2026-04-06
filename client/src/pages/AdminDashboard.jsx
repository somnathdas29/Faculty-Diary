import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import api from '../lib/axios';
import { Users, GraduationCap, FileText, Activity, ShieldAlert, CheckCircle, Search } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuthStore();
  const [facultyList, setFacultyList] = useState([]);
  const [stats, setStats] = useState({
     total: 0,
     active: 0,
     departments: 0,
  });

  useEffect(() => {
    fetchFacultyList();
  }, []);

  const fetchFacultyList = async () => {
    try {
      const res = await api.get('/api/admin/faculty-list');
      setFacultyList(res.data);
      
      const departments = new Set(res.data.map(f => f.department)).size;
      setStats({
          total: res.data.length,
          active: res.data.filter(f => f.isActive).length,
          departments
      });
    } catch (error) {
       console.error(error);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
      try {
          await api.put(`/api/admin/faculty/${id}/status`, { isActive: !currentStatus });
          fetchFacultyList(); // Refresh list to get updated status
      } catch (error) {
          console.error(error);
      }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
         <div>
           <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
           <p className="text-muted-foreground mt-1">Administer faculty accesses and view cross-department metrics.</p>
         </div>
         <div className="hidden sm:flex items-center gap-3 bg-secondary px-4 py-2 rounded-xl border border-border">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-sm font-medium">System Online</span>
         </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform border-t-4 border-t-primary">
           <div className="absolute top-0 right-0 p-4 opacity-10">
              <Users className="w-16 h-16 text-primary" />
           </div>
           <p className="text-sm font-medium text-muted-foreground mb-1">Total Faculty Accounts</p>
           <h3 className="text-4xl font-extrabold">{stats.total}</h3>
           <p className="text-xs text-primary font-medium mt-4">Registered in the system</p>
        </div>

        <div className="glass rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform border-t-4 border-t-green-500">
           <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity className="w-16 h-16 text-green-500" />
           </div>
           <p className="text-sm font-medium text-muted-foreground mb-1">Active Accounts</p>
           <h3 className="text-4xl font-extrabold text-green-500">{stats.active}</h3>
           <p className="text-xs text-green-500 font-medium mt-4">{stats.total - stats.active} accounts deactivated</p>
        </div>

        <div className="glass rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform border-t-4 border-t-accent">
           <div className="absolute top-0 right-0 p-4 opacity-10">
              <GraduationCap className="w-16 h-16 text-accent" />
           </div>
           <p className="text-sm font-medium text-muted-foreground mb-1">Departments</p>
           <h3 className="text-4xl font-extrabold text-accent">{stats.departments}</h3>
           <p className="text-xs text-accent font-medium mt-4">Across the institution</p>
        </div>
      </div>

      {/* Faculty Data Table */}
      <div className="glass rounded-3xl p-6 md:p-8">
         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold">Faculty Roster</h3>
            <div className="relative w-full sm:w-64">
               <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
               <input 
                  type="text" 
                  placeholder="Search faculty..." 
                  className="w-full bg-background/50 border border-border rounded-xl pl-10 pr-4 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
               />
            </div>
         </div>

         <div className="overflow-x-auto rounded-xl border border-border bg-background/20 backdrop-blur-md">
            <table className="w-full text-sm text-left">
               <thead className="bg-secondary border-b border-border text-xs uppercase text-muted-foreground">
                  <tr>
                     <th className="px-6 py-4 font-semibold tracking-wider">Faculty Member</th>
                     <th className="px-6 py-4 font-semibold tracking-wider">Emp ID</th>
                     <th className="px-6 py-4 font-semibold tracking-wider">Department</th>
                     <th className="px-6 py-4 font-semibold tracking-wider">Designation</th>
                     <th className="px-6 py-4 font-semibold tracking-wider">Status</th>
                     <th className="px-6 py-4 font-semibold tracking-wider text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                  {facultyList.map(faculty => (
                     <tr key={faculty._id} className="hover:bg-secondary transition-colors">
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                                 {faculty.name.charAt(0)}
                              </div>
                              <div>
                                 <p className="font-semibold text-foreground">{faculty.name}</p>
                                 <p className="text-xs text-muted-foreground">{faculty.email}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground font-mono text-xs">{faculty.employeeId}</td>
                        <td className="px-6 py-4 font-medium">{faculty.department}</td>
                        <td className="px-6 py-4 text-muted-foreground">{faculty.designation}</td>
                        <td className="px-6 py-4">
                           <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${faculty.isActive ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                              {faculty.isActive ? <CheckCircle className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                              {faculty.isActive ? 'Active' : 'Disabled'}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button 
                              onClick={() => toggleStatus(faculty._id, faculty.isActive)}
                              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${faculty.isActive ? 'text-red-500 hover:bg-red-500/10' : 'text-green-500 hover:bg-green-500/10'}`}
                           >
                              {faculty.isActive ? 'Deactivate' : 'Activate'}
                           </button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
