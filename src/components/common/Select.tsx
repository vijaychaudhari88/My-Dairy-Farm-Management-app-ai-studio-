import React from 'react';

interface SelectOption {
  value: string;
  label: string;
}

// FIX: Changed to a type intersection to correctly inherit SelectHTMLAttributes.
// This resolves issues with props like 'id' and 'name' not being recognized.
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: SelectOption[];
  error?: string;
  info?: string;
};

export default function Select(props: SelectProps) {
  const { label, error, info, id, options, ...rest } = props;
  const selectId = id || label?.replace(/\s+/g, '-').toLowerCase();
  
  return (
    <div>
      {label && 
        <label htmlFor={selectId} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      }
      <select
        {...rest}
        id={selectId}
        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {info && !error && <p className="mt-1 text-xs text-gray-500">{info}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}