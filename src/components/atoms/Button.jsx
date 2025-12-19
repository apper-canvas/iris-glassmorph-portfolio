import React from "react";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

const Button = React.forwardRef(({ 
  children, 
  className, 
  variant = "primary",
  size = "md",
  ...props 
}, ref) => {
  const variants = {
    primary: "bg-gradient-to-r from-primary to-accent text-white hover:shadow-[0_0_30px_rgba(107,78,255,0.5)] hover:scale-105",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white hover:shadow-[0_0_20px_rgba(107,78,255,0.3)]",
    ghost: "text-white hover:bg-white/10 hover:backdrop-blur-lg"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-semibold font-body transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
});

Button.displayName = "Button";

export default Button;