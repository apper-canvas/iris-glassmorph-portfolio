import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const Empty = ({ 
  title = "Nothing here yet", 
  description = "Check back soon for updates",
  action,
  actionLabel = "Go Home"
}) => {
  return (
    <div className="min-h-[50vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6 max-w-md"
      >
        <div className="relative w-32 h-32 mx-auto">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-10"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360] 
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <ApperIcon name="Inbox" size={64} className="text-white/30" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-display font-bold text-white">{title}</h3>
          <p className="text-white/60 font-body">{description}</p>
        </div>

        {action && (
          <Button onClick={action} variant="outline">
            {actionLabel}
          </Button>
        )}
      </motion.div>
    </div>
  );
};

export default Empty;