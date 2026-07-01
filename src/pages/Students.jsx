import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, SlidersHorizontal, ChevronLeft, ChevronRight, UserMinus } from 'lucide-react';
import { useStudents } from '../context/StudentContext';
import { DEPARTMENTS } from '../data/students';
import SearchBar from '../components/SearchBar';
import Dropdown from '../components/Dropdown';
import Button from '../components/Button';
import StudentTable from '../components/StudentTable';
import StudentCard from '../components/StudentCard';
import EmptyState from '../components/EmptyState';
import LoadingSkeleton from '../components/LoadingSkeleton';
import Modal from '../components/Modal';

const Students = () => {
  const navigate = useNavigate();
  const { students, loading, triggerLoading, deleteStudent } = useStudents();

  // Search & Filter State
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);
  
  const itemsPerPage = 6;

  // Filter students based on search queries and department
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase());
      
      const matchesDept = deptFilter === '' || student.department === deptFilter;

      return matchesSearch && matchesDept;
    });
  }, [students, search, deptFilter]);

  // Reset page when filter/search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, deptFilter]);

  // Pagination bounds
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage) || 1;
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredStudents.slice(start, start + itemsPerPage);
  }, [filteredStudents, currentPage]);

  const handleNavigateToAdd = () => {
    triggerLoading(() => navigate('/add'));
  };

  const handleResetFilters = () => {
    setSearch('');
    setDeptFilter('');
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="w-64 h-10 bg-white rounded-xl border border-slate-100 shadow-soft animate-pulse" />
          <div className="w-48 h-10 bg-white rounded-xl border border-slate-100 shadow-soft animate-pulse" />
        </div>
        <LoadingSkeleton type="table" count={6} />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Filter & Actions Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search name, roll, email..."
            className="w-full sm:max-w-xs md:max-w-md"
          />
          <div className="w-full sm:max-w-[200px]">
            <Dropdown
              value={deptFilter}
              onChange={setDeptFilter}
              options={DEPARTMENTS}
              placeholder="All Departments"
              className="w-full"
            />
          </div>
        </div>
        <div className="shrink-0">
          <Button
            variant="primary"
            size="md"
            icon={Plus}
            onClick={handleNavigateToAdd}
          >
            Add Student
          </Button>
        </div>
      </div>

      {/* Database Listing Grid/Table */}
      {filteredStudents.length > 0 ? (
        <div className="space-y-6">
          {/* Desktop Table View */}
          <div className="hidden md:block">
            <StudentTable
              students={paginatedStudents}
              onDeleteClick={(student) => setDeleteTarget(student)}
            />
          </div>

          {/* Mobile Grid Cards View */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:hidden">
            {paginatedStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onDeleteClick={(student) => setDeleteTarget(student)}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-400">
                Showing {Math.min(filteredStudents.length, (currentPage - 1) * itemsPerPage + 1)} to{' '}
                {Math.min(filteredStudents.length, currentPage * itemsPerPage)} of {filteredStudents.length} files
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  icon={ChevronLeft}
                  className="px-2.5"
                >
                  Prev
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`
                          w-8 h-8 rounded-lg text-xs font-bold transition-all duration-200
                          ${currentPage === pageNum
                            ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10'
                            : 'text-slate-500 hover:bg-slate-50'
                          }
                        `}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  icon={ChevronRight}
                  iconPosition="right"
                  className="px-2.5"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <EmptyState
          title="No Student Records Found"
          description="Your search criteria did not match any student files. Please verify the roll number spelling or clear filters."
          onAction={handleResetFilters}
          icon={UserMinus}
        />
      )}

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

export default Students;
