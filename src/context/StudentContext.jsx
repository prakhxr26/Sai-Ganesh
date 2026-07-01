import React, { createContext, useState, useContext } from 'react';
import { initialStudents } from '../data/students';

const StudentContext = createContext();

export const useStudents = () => {
  return useContext(StudentContext);
};

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState(initialStudents);
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(false);

  const addToast = (message, type = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const triggerLoading = (callback, duration = 650) => {
    setLoading(true);
    setTimeout(() => {
      if (callback) callback();
      setLoading(false);
    }, duration);
  };

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now().toString(),
      // Use fallback default avatar if none provided
      avatar: student.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&h=256&fit=crop"
    };
    setStudents((prev) => [newStudent, ...prev]);
    addToast(`Student "${newStudent.name}" added successfully!`, 'success');
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updatedStudent } : s))
    );
    addToast(`Student "${updatedStudent.name}" updated successfully!`, 'success');
  };

  const deleteStudent = (id) => {
    const studentToDelete = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (studentToDelete) {
      addToast(`Student "${studentToDelete.name}" deleted successfully!`, 'danger');
    }
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        toasts,
        loading,
        addToast,
        removeToast,
        triggerLoading,
        addStudent,
        updateStudent,
        deleteStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
