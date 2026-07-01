import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Edit3, Trash2 } from 'lucide-react';
import { useStudents } from '../context/StudentContext';

const departmentStyles = {
  "Computer Science": "bg-blue-50 text-blue-700 border-blue-100",
  "Mechanical Engineering": "bg-rose-50 text-rose-700 border-rose-100",
  "Electrical Engineering": "bg-amber-50 text-amber-700 border-amber-100",
  "Civil Engineering": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Business Administration": "bg-purple-50 text-purple-700 border-purple-100"
};

const StudentTable = ({ students, onDeleteClick }) => {
  const navigate = useNavigate();
  const { triggerLoading } = useStudents();

  const handleView = (id) => {
    triggerLoading(() => navigate(`/student/${id}`));
  };

  const handleEdit = (id) => {
    triggerLoading(() => navigate(`/edit/${id}`));
  };

  return (
    <div className="w-full overflow-x-auto bg-white rounded-2xl border border-slate-100 shadow-soft">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/50">
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Profile</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Name</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Roll Number</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Department</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Semester</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {students.map((student) => {
            const deptStyle = departmentStyles[student.department] || "bg-slate-50 text-slate-600 border-slate-100";
            return (
              <tr key={student.id} className="hover:bg-slate-50/30 transition-colors group">
                {/* Profile Pic */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-100 shadow-xs"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&h=256&fit=crop";
                    }}
                  />
                </td>

                {/* Name */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {student.name}
                  </div>
                </td>

                {/* Roll Number */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-mono font-medium text-slate-500">
                    {student.rollNumber}
                  </div>
                </td>

                {/* Department Badge */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 text-[11px] font-bold border rounded-lg ${deptStyle}`}>
                    {student.department}
                  </span>
                </td>

                {/* Semester Tag */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-0.5 text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-md">
                    Sem {student.semester}
                  </span>
                </td>

                {/* Email */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-500 font-medium">{student.email}</div>
                </td>

                {/* Action Buttons */}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    {/* View Button */}
                    <button
                      onClick={() => handleView(student.id)}
                      title="View Student"
                      className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Edit Button */}
                    <button
                      onClick={() => handleEdit(student.id)}
                      title="Edit Student"
                      className="p-2 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-200"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => onDeleteClick(student)}
                      title="Delete Student"
                      className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
