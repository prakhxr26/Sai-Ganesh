import React from 'react';

const InputField = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  error,
  required = false,
  className = "",
  id,
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`
          w-full px-4 py-2.5 bg-white text-slate-700 text-sm border rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200
          ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200'}
        `}
        {...props}
      />
      {error && <span className="text-[10px] font-semibold text-red-500 mt-1">{error}</span>}
    </div>
  );
};

export default InputField;
