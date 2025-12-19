import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";

const SocialLink = ({ platform, url, icon }) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200"
      whileHover={{ scale: 1.05, x: 2 }}
      transition={{ duration: 0.15 }}
    >
      <ApperIcon name={icon} size={18} />
      <span className="text-sm font-body">{platform}</span>
    </motion.a>
  );
};

export default SocialLink;