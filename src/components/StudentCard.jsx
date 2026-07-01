import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Edit3, Trash2, Mail, Phone, Calendar } from 'lucide-react';
import { useStudents } from '../context/StudentContext';

const departmentStyles = {
  "Computer Science": "bg-blue-50 text-blue-700 border-blue-100",
  "Mechanical Engineering": "bg-rose-50 text-rose-700 border-rose-100",
  "Electrical Engineering": "bg-amber-50 text-amber-700 border-amber-100",
  "Civil Engineering": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Business Administration": "bg-purple-50 text-purple-700 border-purple-100"
};

const StudentCard = ({ student, onDeleteClick }) => {
  const navigate = useNavigate();
  const { triggerLoading } = useStudents();
  const deptStyle = departmentStyles[student.department] || "bg-slate-50 text-slate-600 border-slate-100";

  const handleView = () => {
    triggerLoading(() => navigate(`/student/${student.id}`));
  };

  const handleEdit = () => {
    triggerLoading(() => navigate(`/edit/${student.id}`));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-premium transition-all duration-300 p-5 flex flex-col items-center text-center relative group">
      {/* Top action context for deletion */}
      <button
        onClick={() => onDeleteClick(student)}
        className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
        title="Delete Student"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      {/* Avatar */}
      <div className="relative mb-3">
        <img
          src={student.avatar}
          alt={student.name}
          className="w-20 h-20 rounded-2xl object-cover border border-slate-100 shadow-sm"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&h=256&fit=crop";
          }}
        />
        <span className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 text-[9px] font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-md">
          Sem {student.semester}
        </span>
      </div>

      {/* Name and Roll */}
      <h3 className="text-sm font-bold text-slate-800 leading-snug group-hover:text-blue-600 transition-colors">
        {student.name}
      </h3>
      <p className="text-[11px] font-mono font-semibold text-slate-400 mt-1 uppercase">
        {student.rollNumber}
      </p>

      {/* Department Badge */}
      <span className={`mt-3 px-2.5 py-0.5 text-[10px] font-bold border rounded-lg ${deptStyle}`}>
        {student.department}
      </span>

      {/* Details list */}
      <div className="w-full border-t border-slate-50 mt-4 pt-3.5 space-y-2">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 justify-center">
          <Mail className="w-3.5 h-3.5 text-slate-400" />
          <span className="truncate max-w-[180px]">{student.email}</span>
        </div>
        {student.phone && (
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 justify-center">
            <Phone className="w-3.5 h-3.5 text-slate-400" />
            <span>{student.phone}</span>
          </div>
        )}
      </div>

      {/* View & Edit buttons */}
      <div className="flex gap-2 w-full mt-5">
        <button
          onClick={handleView}
          className="flex-1 py-2 px-3 border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-[11px] font-bold text-slate-600 hover:text-blue-600 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Profile</span>
        </button>
        <button
          onClick={handleEdit}
          className="flex-1 py-2 px-3 bg-slate-50 hover:bg-slate-100 border border-transparent text-[11px] font-bold text-slate-700 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5"
        >
          <Edit3 className="w-3.5 h-3.5 text-slate-500" />
          <span>Edit File</span>
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
