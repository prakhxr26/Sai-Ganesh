import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, X, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { useStudents } from '../context/StudentContext';
import { DEPARTMENTS, SEMESTERS } from '../data/students';
import InputField from '../components/InputField';
import Dropdown from '../components/Dropdown';
import Button from '../components/Button';
import LoadingSkeleton from '../components/LoadingSkeleton';

const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&h=256&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=256&h=256&fit=crop",
];

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, updateStudent, loading, triggerLoading } = useStudents();

  // Find the student to edit
  const student = students.find((s) => s.id === id);

  // Form State
  const [form, setForm] = useState({
    name: '',
    rollNumber: '',
    email: '',
    phone: '',
    department: '',
    semester: '',
    dob: '',
    address: '',
    avatar: ''
  });

  const [customAvatar, setCustomAvatar] = useState(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [errors, setErrors] = useState({});

  // Prefill form values once student is resolved
  useEffect(() => {
    if (student) {
      setForm({
        name: student.name,
        rollNumber: student.rollNumber,
        email: student.email,
        phone: student.phone,
        department: student.department,
        semester: student.semester,
        dob: student.dob,
        address: student.address,
        avatar: student.avatar
      });

      // Check if current avatar is custom
      const isPreset = AVATAR_PRESETS.includes(student.avatar);
      if (!isPreset && student.avatar) {
        setCustomAvatar(true);
        setCustomAvatarUrl(student.avatar);
      }
    } else if (!loading) {
      // If student not found and not loading, go back
      navigate('/students');
    }
  }, [student, loading, navigate]);

  const handleInputChange = (field, val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Full Name is required';
    if (!form.rollNumber.trim()) newErrors.rollNumber = 'Roll Number is required';
    
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = 'Please provide a valid email format';
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (form.phone.replace(/[^0-9]/g, '').length < 8) {
      newErrors.phone = 'Please provide a valid phone number (at least 8 digits)';
    }

    if (!form.department) newErrors.department = 'Department selection is required';
    if (!form.semester) newErrors.semester = 'Semester selection is required';
    if (!form.dob) newErrors.dob = 'Date of Birth is required';
    if (!form.address.trim()) newErrors.address = 'Mailing Address is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const finalStudentData = {
      ...form,
      avatar: customAvatar ? (customAvatarUrl || form.avatar) : form.avatar
    };

    triggerLoading(() => {
      updateStudent(id, finalStudentData);
      navigate('/students');
    }, 850);
  };

  const handleCancel = () => {
    triggerLoading(() => navigate('/students'), 450);
  };

  if (loading || !student) {
    return (
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        <div className="w-40 h-8 bg-slate-200 rounded animate-pulse" />
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-soft space-y-4">
          <div className="w-1/4 h-6 bg-slate-200 rounded animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-10 bg-slate-100 rounded animate-pulse" />
            <div className="h-10 bg-slate-100 rounded animate-pulse" />
            <div className="h-10 bg-slate-100 rounded animate-pulse" />
            <div className="h-10 bg-slate-100 rounded animate-pulse" />
          </div>
          <div className="h-28 bg-slate-100 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleCancel}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-800 tracking-tight">Modify Student Folder</h1>
          <p className="text-xs text-slate-400 font-medium">Update register fields for student "{student.name}".</p>
        </div>
      </div>

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-2xl shadow-soft p-6 space-y-6">
        {/* Avatar Picker Section */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Profile Image Selection</label>
          <div className="flex flex-col sm:flex-row gap-5 items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            <img
              src={customAvatar ? (customAvatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&h=256&fit=crop") : form.avatar}
              alt="Selected Avatar"
              className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-sm shrink-0 bg-white"
            />
            
            <div className="flex-1 space-y-3.5 w-full">
              {!customAvatar ? (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">Select a preset avatar:</p>
                  <div className="flex flex-wrap gap-2.5">
                    {AVATAR_PRESETS.map((preset, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => handleInputChange('avatar', preset)}
                        className={`
                          w-10 h-10 rounded-xl overflow-hidden border-2 transition-all duration-200 shrink-0
                          ${form.avatar === preset ? 'border-blue-600 scale-105 shadow-sm' : 'border-transparent hover:scale-105'}
                        `}
                      >
                        <img src={preset} alt={`preset-${idx}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setCustomAvatar(true)}
                      className="h-10 px-3 bg-white border border-slate-200 hover:border-blue-500 hover:text-blue-600 rounded-xl text-xs font-bold text-slate-500 flex items-center gap-1.5 transition-all duration-200"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Custom URL</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2.5 items-end">
                  <InputField
                    label="Custom Image Link"
                    placeholder="https://images.unsplash.com/..."
                    value={customAvatarUrl}
                    onChange={(e) => setCustomAvatarUrl(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="secondary"
                    size="md"
                    className="h-[42px]"
                    onClick={() => {
                      setCustomAvatar(false);
                      setCustomAvatarUrl('');
                    }}
                  >
                    Use Presets
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Inputs Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="Full Name"
            placeholder="e.g. Rahul Patil"
            value={form.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            error={errors.name}
            required
          />
          
          <InputField
            label="Roll Number"
            placeholder="e.g. CS2024045"
            value={form.rollNumber}
            onChange={(e) => handleInputChange('rollNumber', e.target.value)}
            error={errors.rollNumber}
            required
          />

          <InputField
            label="Email Address"
            type="email"
            placeholder="e.g. rahul@edu.in"
            value={form.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            error={errors.email}
            required
          />

          <InputField
            label="Phone Number"
            placeholder="e.g. +91 99887 76655"
            value={form.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            error={errors.phone}
            required
          />

          <Dropdown
            label="Department"
            options={DEPARTMENTS}
            value={form.department}
            onChange={(val) => handleInputChange('department', val)}
            error={errors.department}
            placeholder="Select Department"
          />

          <Dropdown
            label="Semester"
            options={SEMESTERS.map(s => ({ value: s, label: `Semester ${s}` }))}
            value={form.semester}
            onChange={(val) => handleInputChange('semester', val)}
            error={errors.semester}
            placeholder="Select Semester"
          />

          <InputField
            label="Date of Birth"
            type="date"
            value={form.dob}
            onChange={(e) => handleInputChange('dob', e.target.value)}
            error={errors.dob}
            required
            className="md:col-span-2"
          />

          <div className="flex flex-col gap-1.5 w-full md:col-span-2">
            <label htmlFor="address-field" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Mailing Address <span className="text-red-500">*</span>
            </label>
            <textarea
              id="address-field"
              rows="3"
              placeholder="e.g. Street Name, Apartment, Area, City, State - Pincode"
              value={form.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className={`
                w-full px-4 py-2.5 bg-white text-slate-700 text-sm border rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 resize-none
                ${errors.address ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200'}
              `}
            />
            {errors.address && <span className="text-[10px] font-semibold text-red-500 mt-1">{errors.address}</span>}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <Button
            variant="secondary"
            size="md"
            icon={X}
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            icon={Save}
          >
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditStudent;
