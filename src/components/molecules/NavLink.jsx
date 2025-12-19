import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

const NavLink = ({ href, children, className = "" }) => {
  return (
    <motion.a
      href={href}
      className={cn(
        "relative text-sm font-body font-medium text-white/80 uppercase tracking-wider transition-colors duration-200 hover:text-white group",
        className
      )}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-full"></span>
    </motion.a>
  );
};

export default NavLink;