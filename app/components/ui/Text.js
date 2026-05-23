'use client';

export default function Text({ children, className = '', size = 'base', color = 'gray' }) {
  const sizes = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };
  
  const colors = {
    gray: 'text-gray-600',
    dark: 'text-gray-800',
    light: 'text-gray-500',
    white: 'text-white'
  };
  
  return (
    <p className={`${sizes[size]} ${colors[color]} ${className}`}>
      {children}
    </p>
  );
}