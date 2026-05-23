import { motion } from 'framer-motion';

export default function LuxuryButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  icon: Icon,
  type = 'button',
  disabled = false
}) {
  // Style configurations
  const baseStyle = "relative px-8 py-3.5 font-sans text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 select-none overflow-hidden border font-medium";
  
  const variants = {
    primary: "bg-primary border-primary text-bg-ivory hover:text-secondary hover:border-secondary shadow-md",
    secondary: "bg-secondary border-secondary text-primary hover:bg-gold-hover hover:border-gold-hover shadow-md",
    outline: "bg-transparent border-primary/40 text-primary hover:border-primary hover:bg-primary/5",
    goldOutline: "bg-transparent border-secondary/40 text-secondary hover:border-secondary hover:bg-secondary/5",
    minimal: "border-transparent bg-transparent text-primary hover:text-secondary px-4 py-2"
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {/* Visual background ripple/shimmer effect */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]" />
      
      {children}
      {Icon && <Icon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </motion.button>
  );
}
