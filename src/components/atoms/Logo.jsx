import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";

const Logo = ({ className = "" }) => {
  return (
    <motion.div 
      className={`flex items-center gap-2 ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-accent opacity-20 blur-md"
        />
        <div className="relative bg-gradient-to-br from-primary to-accent p-2 rounded-lg">
          <ApperIcon name="Sparkles" size={24} className="text-white" />
        </div>
      </div>
      <span className="text-xl font-display font-bold text-white tracking-tight">
        TRICKS
      </span>
    </motion.div>
  );
};

export default Logo;