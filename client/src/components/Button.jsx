/**
 * Shared pill-shaped Button component.
 * Variants: primary | outlineDark | outlineLight | aloe | secondary
 */
import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:      'bg-black text-white border border-black hover:bg-zinc-800',
  outlineDark:  'bg-transparent text-white border-2 border-white hover:bg-white hover:text-black',
  outlineLight: 'bg-white text-black border border-black hover:bg-zinc-100',
  aloe:         'bg-[#c1fbd4] text-black border border-[#c1fbd4] hover:bg-[#a8f9c2]',
  secondary:    'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200',
};

const Button = ({
  variant = 'primary',
  children,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  ...rest
}) => {
  const base =
    'rounded-full px-6 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${className}`}
      {...rest}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};

export default Button;
