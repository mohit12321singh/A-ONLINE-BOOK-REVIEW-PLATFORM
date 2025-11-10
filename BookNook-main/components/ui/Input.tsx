import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  id: string;
  error?: string;
  as?: 'input' | 'textarea';
  rows?: number;
}

const Input: React.FC<InputProps> = ({ label, id, error, as = 'input', ...props }) => {
  const commonClasses = `w-full px-4 py-2.5 border rounded-lg bg-slate-50/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/70 transition duration-200 ${error ? 'border-red-500' : 'border-slate-300 dark:border-slate-600'}`;

  const InputComponent = as === 'textarea' ? 'textarea' : 'input';

  return (
    <div className="mb-5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
      </label>
      <InputComponent id={id} className={commonClasses} {...props} />
      {error && <p className="text-red-500 text-xs mt-1.5">{error}</p>}
    </div>
  );
};

export default Input;