import React from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = {
  default: 'bg-primary text-white hover:bg-primary/90',
  hero: 'bg-gradient-to-r from-primary via-secondary to-accent text-white hover:opacity-90',
  outline: 'border border-primary text-primary hover:bg-primary/10',
  secondary: 'bg-secondary text-white hover:bg-secondary/80',
  accent: 'bg-accent text-white hover:bg-accent/90',
};

const buttonSizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 px-3 rounded-md',
  lg: 'h-12 px-8 rounded-lg text-lg',
};

const Button = React.forwardRef(({ 
  className, 
  variant = 'default',
  size = 'default',
  asChild = false,
  children,
  ...props 
}, ref) => {
  const Comp = asChild ? 'span' : 'button';

  return (
    <Comp
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 rounded-lg',
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </Comp>
  );
});

Button.displayName = 'Button';

export { Button, buttonVariants };