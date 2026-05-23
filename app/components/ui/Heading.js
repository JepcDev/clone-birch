'use client';

export default function Heading({ level = 1, children, className = '' }) {
  const Tag = `h${level}`;
  const styles = {
    1: 'text-4xl md:text-5xl lg:text-6xl font-serif font-bold',
    2: 'text-3xl md:text-4xl font-serif font-bold',
    3: 'text-2xl md:text-3xl font-serif font-semibold',
    4: 'text-xl font-semibold',
  };
  
  return (
    <Tag className={`text-birch-green ${styles[level]} ${className}`}>
      {children}
    </Tag>
  );
}