// Shared button styles — used by <Button> and by links styled as buttons.
const variants = {
  primary:
    'bg-navy-900 text-white hover:bg-navy-700 active:bg-navy-800 border border-navy-900 hover:border-navy-700',
  teal: 'bg-teal-700 text-white hover:bg-teal-800 border border-teal-700 hover:border-teal-800',
  light: 'bg-white text-navy-900 hover:bg-paper border border-white hover:border-paper',
  outline: 'bg-transparent text-navy-900 border border-navy-900/25 hover:border-navy-900 hover:bg-navy-900/[0.03]',
  'outline-light': 'bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/5',
}

const sizes = {
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-13 px-6 text-base',
  sm: 'h-9 px-4 text-sm',
}

export function buttonClass({ variant = 'primary', size = 'md', className = '' } = {}) {
  return [
    'inline-flex items-center justify-center gap-2 rounded-[3px] font-medium tracking-[0.01em]',
    'transition-colors duration-200 ease-out-soft whitespace-nowrap select-none',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    variants[variant],
    sizes[size],
    className,
  ].join(' ')
}
