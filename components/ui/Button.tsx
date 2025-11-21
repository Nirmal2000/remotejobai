import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Button component following the AI Job Board design system
 *
 * Variants:
 * - primary: Black background, white text (Apply Now, Post a Job)
 * - secondary: White background, gray text with border (Save Job, Cancel)
 * - accent: Green background, white text (Apply on featured card)
 * - danger: Red background, white text (Delete)
 * - ghost: Black background, white text, smaller size (Clear Filters)
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variantStyles = {
      primary: 'bg-black text-white hover:bg-gray-800 active:bg-gray-700 focus:ring-gray-900 disabled:opacity-50 disabled:cursor-not-allowed',
      secondary: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 active:bg-gray-100 focus:ring-gray-200 disabled:opacity-50 disabled:cursor-not-allowed',
      accent: 'bg-green-500 text-white hover:bg-green-600 active:bg-green-700 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed',
      danger: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed',
      ghost: 'bg-black text-white hover:bg-gray-800 active:bg-gray-700 focus:ring-gray-900 disabled:opacity-50 disabled:cursor-not-allowed'
    };

    const sizeStyles = {
      sm: variant === 'ghost' ? 'px-4 py-2 text-sm' : 'px-5 py-2.5 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg'
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
