import React from 'react';

// FIX: Changed to a type intersection to correctly inherit InputHTMLAttributes.
// This resolves issues with props like 'id' and 'name' not being recognized.
type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  info?: string;
};

export default function Input(props: InputProps) {
  const { label, error, info, id, ...rest } = props;
  const inputId = id || label.replace(/\s+/g, '-').toLowerCase();
  
  return (
    <div className="mb-4">
      <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        {...rest}
        id={inputId}
        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {info && !error && <p className="mt-1 text-xs text-gray-500">{info}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}