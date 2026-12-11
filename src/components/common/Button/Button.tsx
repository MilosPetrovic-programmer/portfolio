import React from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleProps {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  className?: string;
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonStyleProps {
  readonly isLoading?: boolean;
}

export type ButtonLinkProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'href'
> &
  ButtonStyleProps & { readonly href: string };

const baseStyles =
  'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ' +
  'disabled:opacity-50 disabled:pointer-events-none select-none';

const variantStyles: Readonly<Record<ButtonVariant, string>> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  outline: 'border border-border bg-transparent text-foreground hover:bg-surface-hover',
  ghost: 'bg-transparent text-foreground hover:bg-surface-hover',
};

const sizeStyles: Readonly<Record<ButtonSize, string>> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};

const getButtonClassName = (
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string
): string => cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  disabled,
  ...props
}) => (
  <button
    className={getButtonClassName(variant, size, className)}
    disabled={disabled || isLoading}
    {...props}
  >
    {isLoading ? (
      <span
        className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
        aria-hidden="true"
      />
    ) : null}
    {children}
  </button>
);

export const ButtonLink: React.FC<ButtonLinkProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) => (
  <a className={getButtonClassName(variant, size, className)} {...props}>
    {children}
  </a>
);
