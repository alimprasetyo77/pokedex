import type { InputHTMLAttributes } from "react";

const Input = ({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      className={`
        w-full px-3.5 h-8 text-sm text-gray-900 bg-slate-50 border border-gray-300 rounded-lg 
        shadow-sm transition duration-200 ease-in-out
        placeholder:text-gray-400
        focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100
        disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    />
  );
};

export default Input;
