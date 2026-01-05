import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DeepDiveProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  variant?: 'default' | 'featured' | 'minimal';
}

export default function DeepDive({ 
  title, 
  description, 
  children, 
  className,
  variant = 'default' 
}: DeepDiveProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl transition-all duration-200',
        variant === 'default' && 'p-6 shadow-[0_2px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]',
        variant === 'featured' && 'p-8 shadow-[0_8px_24px_rgba(0,0,0,0.12)] border-2 border-[#FF5A5F]',
        variant === 'minimal' && 'p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]',
        className
      )}
    >
      {title && (
        <h3 className="font-['Fraunces'] font-semibold text-[#222222] text-2xl mb-3">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-[#717171] text-base mb-4 leading-relaxed">
          {description}
        </p>
      )}
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
}
