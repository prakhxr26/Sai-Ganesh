import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Mail, Phone, Calendar, MapPin, Building, GraduationCap, UserCheck } from 'lucide-react';
import { useStudents } from '../context/StudentContext';
import Button from '../components/Button';
import LoadingSkeleton from '../components/LoadingSkeleton';

const bannerColors = {
  "Computer Science": "from-blue-500 to-indigo-600",
  "Mechanical Engineering": "from-rose-500 to-red-600",
  "Electrical Engineering": "from-amber-500 to-orange-600",
  "Civil Engineering": "from-emerald-500 to-teal-600",
  "Business Administration": "from-purple-500 to-pink-600"
};

const departmentStyles = {
  "Computer Science": "bg-blue-50 text-blue-700 border-blue-100",
  "Mechanical Engineering": "bg-rose-50 text-rose-700 border-rose-100",
  "Electrical Engineering": "bg-amber-50 text-amber-700 border-amber-100",
  "Civil Engineering": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Business Administration": "bg-purple-50 text-purple-700 border-purple-100"
};

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, loading, triggerLoading } = useStudents();

  // Find the student
  const student = students.find((s) => s.id === id);

  const handleBack = () => {
    triggerLoading(() => navigate('/students'), 450);
  };

  const handleEdit = () => {
    if (student) {
      triggerLoading(() => navigate(`/edit/${student.id}`), 450);
    }
  };

  if (loading || !student) {
    return (
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        <div className="w-40 h-8 bg-slate-200 rounded animate-pulse" />
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-soft animate-pulse">
          <div className="h-32 bg-slate-200" />
          <div className="p-6 -mt-10 flex flex-col items-center">
            <div className="w-24 h-24 bg-slate-300 rounded-3xl border-4 border-white" />
            <div className="w-48 h-6 bg-slate-200 rounded mt-4" />
            <div className="w-32 h-4 bg-slate-200 rounded mt-2" />
          </div>
          <div className="p-6 border-t border-slate-100 space-y-4">
            <div className="h-5 bg-slate-100 rounded w-1/2" />
            <div className="h-5 bg-slate-100 rounded w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  const gradient = bannerColors[student.department] || "from-slate-500 to-slate-600";
  const deptStyle = departmentStyles[student.department] || "bg-slate-50 text-slate-600 border-slate-100";

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Top Header Row */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 py-2 px-3.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-800 transition-all duration-200 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to List</span>
        </button>
        <Button
          variant="primary"
          size="md"
          icon={Edit3}
          onClick={handleEdit}
        >
          Edit Profile
        </Button>
      </div>

      {/* Main Profile Card Container */}
      <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-soft">
        {/* Banner with color theme of Department */}
        <div className={`h-32 bg-gradient-to-r ${gradient} relative`}>
          {/* Subtle decoration pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>

        {/* Profile Avatar overlay */}
        <div className="px-6 pb-6 relative flex flex-col md:flex-row md:items-end gap-5 -mt-12">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-md bg-white shrink-0"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&h=256&fit=crop";
            }}
          />
          <div className="flex-1 pb-1">
            <h2 className="text-xl font-extrabold text-slate-800 leading-snug">{student.name}</h2>
            <div className="flex flex-wrap items-center gap-2.5 mt-2">
              <span className="text-xs font-mono font-bold text-slate-400 tracking-wider uppercase">
                {student.rollNumber}
              </span>
              <span className="text-slate-300 text-xs">&bull;</span>
              <span className={`px-2.5 py-0.5 text-[10px] font-bold border rounded-lg ${deptStyle}`}>
                {student.department}
              </span>
              <span className="text-slate-300 text-xs">&bull;</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-md">
                Semester {student.semester}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Metadata Grid */}
        <div className="border-t border-slate-50 p-6 space-y-6">
          <div>
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-4">Registration File Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Email */}
              <div className="flex gap-3.5 p-3.5 bg-slate-50/50 rounded-xl border border-slate-50">
                <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-slate-400 shrink-0 self-start shadow-2xs">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email Address</span>
                  <p className="text-xs font-semibold text-slate-700 mt-1 select-all">{student.email}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-3.5 p-3.5 bg-slate-50/50 rounded-xl border border-slate-50">
                <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-slate-400 shrink-0 self-start shadow-2xs">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Phone Number</span>
                  <p className="text-xs font-semibold text-slate-700 mt-1 select-all">{student.phone || 'N/A'}</p>
                </div>
              </div>

              {/* DOB */}
              <div className="flex gap-3.5 p-3.5 bg-slate-50/50 rounded-xl border border-slate-50">
                <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-slate-400 shrink-0 self-start shadow-2xs">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Date of Birth</span>
                  <p className="text-xs font-semibold text-slate-700 mt-1">
                    {student.dob ? new Date(student.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                  </p>
                </div>
              </div>

              {/* Department Name */}
              <div className="flex gap-3.5 p-3.5 bg-slate-50/50 rounded-xl border border-slate-50">
                <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-slate-400 shrink-0 self-start shadow-2xs">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Faculty Department</span>
                  <p className="text-xs font-semibold text-slate-700 mt-1">{student.department}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Address row */}
          <div className="pt-4 border-t border-slate-50">
            <div className="flex gap-3.5 p-3.5 bg-slate-50/50 rounded-xl border border-slate-50">
              <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-slate-400 shrink-0 self-start shadow-2xs">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Mailing Address</span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed mt-1">{student.address || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
