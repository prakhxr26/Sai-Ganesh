import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, GraduationCap, Building2, Calendar, ArrowRight, UserCheck } from 'lucide-react';
import { useStudents } from '../context/StudentContext';
import DashboardCard from '../components/DashboardCard';
import StudentTable from '../components/StudentTable';
import Button from '../components/Button';
import LoadingSkeleton from '../components/LoadingSkeleton';
import Modal from '../components/Modal';

const Dashboard = () => {
  const navigate = useNavigate();
  const { students, loading, triggerLoading, deleteStudent } = useStudents();
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = students.length;
    
    // Unique departments
    const depts = new Set(students.map(s => s.department));
    
    // Latest student
    const latest = students.length > 0 ? students[0] : null;

    // Department counts
    const deptDistribution = {};
    students.forEach(s => {
      deptDistribution[s.department] = (deptDistribution[s.department] || 0) + 1;
    });

    return {
      total,
      deptCount: depts.size,
      latestName: latest ? latest.name : 'None',
      deptDistribution: Object.entries(deptDistribution).map(([name, count]) => ({
        name,
        count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0
      })).sort((a, b) => b.count - a.count)
    };
  }, [students]);

  // Recently added students preview (last 4)
  const recentStudents = useMemo(() => {
    return students.slice(0, 4);
  }, [students]);

  const handleNavigateToStudents = () => {
    triggerLoading(() => navigate('/students'));
  };

  const handleNavigateToAdd = () => {
    triggerLoading(() => navigate('/add'));
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <LoadingSkeleton type="cards" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2">
            <LoadingSkeleton type="table" count={4} />
          </div>
          <div className="h-64 bg-white rounded-2xl border border-slate-100 shadow-soft animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 md:p-8 text-white shadow-premium">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight mb-2">Welcome back, Sai Ganesh!</h1>
          <p className="text-sm text-blue-100/90 font-medium">Manage directories, inspect profiles, and register new enrollments seamlessly.</p>
        </div>
        <div className="shrink-0 flex gap-3">
          <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-transparent" onClick={handleNavigateToStudents}>
            View Database
          </Button>
          <Button variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50 border-transparent shadow-md" onClick={handleNavigateToAdd}>
            Add Student
          </Button>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <DashboardCard
          title="Total Enrollments"
          value={stats.total}
          trend="+4%"
          trendType="up"
          icon={Users}
          theme="blue"
        />
        <DashboardCard
          title="Active Departments"
          value={stats.deptCount}
          trend="Constant"
          trendType="neutral"
          icon={Building2}
          theme="emerald"
        />
        <DashboardCard
          title="Newest Enrollment"
          value={stats.latestName}
          trend="Just added"
          trendType="up"
          icon={UserCheck}
          theme="indigo"
        />
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Students Table Preview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-800 tracking-tight">Recent Enrollments</h3>
            <button
              onClick={handleNavigateToStudents}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
          {recentStudents.length > 0 ? (
            <StudentTable
              students={recentStudents}
              onDeleteClick={(student) => setDeleteTarget(student)}
            />
          ) : (
            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-soft text-center text-slate-400">
              No students enrolled yet. Get started by adding a student file!
            </div>
          )}
        </div>

        {/* Department Distribution Widget */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800 tracking-tight">Department Shares</h3>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-soft p-5 space-y-4">
            <div className="pb-3 border-b border-slate-50">
              <p className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase">Distribution Overview</p>
              <h4 className="text-lg font-bold text-slate-800 mt-1">{stats.total} Active Students</h4>
            </div>
            
            <div className="space-y-3.5">
              {stats.deptDistribution.map((dept) => (
                <div key={dept.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span className="truncate pr-2">{dept.name}</span>
                    <span className="shrink-0 text-slate-400">{dept.count} ({dept.percentage}%)</span>
                  </div>
                  {/* Custom Styled Progress Bar */}
                  <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${dept.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
              {stats.deptDistribution.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-6">No department data to display.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteStudent(deleteTarget.id);
          }
        }}
        title="Confirm Student Deletion"
        description={`Are you sure you want to delete the student folder for ${deleteTarget?.name}? This operation is permanent and cannot be undone.`}
        confirmText="Permanently Delete"
        cancelText="Keep File"
        type="danger"
      />
    </div>
  );
};

export default Dashboard;
