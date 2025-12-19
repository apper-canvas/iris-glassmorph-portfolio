import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";

const MobileMenuButton = ({ isOpen, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        animate={{ rotate: isOpen ? 90 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <ApperIcon name={isOpen ? "X" : "Menu"} size={24} />
      </motion.div>
    </motion.button>
  );
};

export default MobileMenuButton;