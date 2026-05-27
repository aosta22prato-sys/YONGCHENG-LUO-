import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  currentTheme?: 'obsidian_gold' | 'ceramic_white' | 'sage_minimalist';
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  size = 'sm',
  currentTheme = 'ceramic_white',
  icon: Icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const isLight = currentTheme === 'ceramic_white';
  const isSage = currentTheme === 'sage_minimalist';

  // Base Transition and Layout styles
  const baseStyle = 'inline-flex items-center justify-center font-medium tracking-wide rounded-md transition-all duration-150 active:scale-[0.98] focus:outline-hidden disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer';

  // Sizing definitions
  const sizeStyles = {
    xs: 'px-2 py-1 text-[10px] gap-1',
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-xs gap-2',
    lg: 'px-5 py-2.5 text-sm gap-2.5',
  };

  // Color schemes based on variant and active theme
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        if (isLight) {
          return 'bg-[#171717] hover:bg-neutral-800 text-white shadow-xs';
        } else if (isSage) {
          return 'bg-[#4B6B56] hover:bg-[#5C8068] text-white shadow-xs';
        } else {
          return 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-xs shadow-blue-500/10';
        }

      case 'secondary':
        if (isLight) {
          return 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200/60';
        } else if (isSage) {
          return 'bg-[#1D2521] hover:bg-[#25302A] text-[#ECF0EC] border border-[#2D3932]';
        } else {
          return 'bg-slate-800/60 hover:bg-slate-800 text-slate-200 border border-slate-700/50';
        }

      case 'outline':
        if (isLight) {
          return 'bg-transparent border border-slate-250 hover:bg-slate-50 text-slate-700 hover:text-slate-900';
        } else if (isSage) {
          return 'bg-transparent border border-[#2D3932] hover:bg-[#1D2521] text-[#A2AEA7] hover:text-[#ECF0EC]';
        } else {
          return 'bg-transparent border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white';
        }

      case 'danger':
        if (isLight) {
          return 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs';
        } else if (isSage) {
          return 'bg-rose-950/40 hover:bg-rose-900/40 text-rose-200 border border-rose-900/30';
        } else {
          return 'bg-red-950/40 border border-red-900/60 hover:bg-red-900/40 text-red-200';
        }

      case 'ghost':
        if (isLight) {
          return 'bg-transparent hover:bg-slate-100 text-slate-600 hover:text-slate-900';
        } else if (isSage) {
          return 'bg-transparent hover:bg-[#1D2521]/60 text-[#A2AEA7] hover:text-[#ECF0EC]';
        } else {
          return 'bg-transparent hover:bg-neutral-900/50 text-neutral-400 hover:text-white';
        }

      default:
        return '';
    }
  };

  return (
    <button
      className={`${baseStyle} ${sizeStyles[size]} ${getVariantStyles()} ${className}`}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
      <span>{children}</span>
    </button>
  );
};
