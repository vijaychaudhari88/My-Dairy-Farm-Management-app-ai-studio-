import React from 'react';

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
      <label htmlFor={inputId} className="block text-sm font-medium text-foreground/90 mb-1">
        {label}
      </label>
      <input
        {...rest}
        id={inputId}
        className={`w-full px-3 py-2 border bg-background rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring ${
          error ? 'border-danger' : 'border-input'
        }`}
      />
      {info && !error && <p className="mt-1 text-xs text-muted-foreground">{info}</p>}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}