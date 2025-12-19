import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const ErrorView = ({ message = "Something went wrong", onRetry }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6 max-w-md"
      >
        <div className="relative w-24 h-24 mx-auto">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-error to-accent opacity-20"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <ApperIcon name="AlertCircle" size={48} className="text-error" />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-display font-bold text-white">Oops!</h2>
          <p className="text-white/70 font-body">{message}</p>
        </div>

        {onRetry && (
          <Button onClick={onRetry} variant="primary">
            <ApperIcon name="RefreshCw" size={18} className="mr-2" />
            Try Again
          </Button>
        )}
      </motion.div>
    </div>
  );
};

export default ErrorView;