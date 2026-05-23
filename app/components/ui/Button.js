'use client';

export default function Button({ children, onClick, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-birch-green text-white hover:bg-green-800',
    outline: 'border-2 border-birch-green text-birch-green hover:bg-birch-beige',
    ghost: 'text-birch-green hover:underline'
  };
  
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-md font-semibold transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}