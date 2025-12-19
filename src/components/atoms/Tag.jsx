import React from "react";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

const Tag = React.forwardRef(({ 
  children, 
  className,
  variant = "default",
  ...props 
}, ref) => {
  const variants = {
    default: "bg-white/5 text-white/80 border-white/10 hover:bg-white/10 hover:border-white/20",
    primary: "bg-primary/10 text-primary border-primary/30 hover:bg-primary/20",
    accent: "bg-accent/10 text-accent border-accent/30 hover:bg-accent/20"
  };

  return (
    <motion.span
      ref={ref}
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-block px-4 py-2 rounded-full text-sm font-body font-medium border backdrop-blur-sm transition-all duration-200 cursor-default",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.span>
  );
});

Tag.displayName = "Tag";

export default Tag;