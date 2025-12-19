import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-[#1a0f2e] to-background px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-8 max-w-2xl"
      >
        <motion.div
          className="relative inline-block"
          animate={{
            rotateY: [0, 360]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        >
          <div className="text-9xl font-display font-bold gradient-text">
            404
          </div>
          <motion.div
            className="absolute -top-4 -right-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <ApperIcon name="Sparkles" size={40} className="text-accent" />
          </motion.div>
        </motion.div>

        <div className="space-y-4">
          <h1 className="text-4xl font-display font-bold text-white">
            Page Not Found
          </h1>
          <p className="text-xl text-white/70 font-body">
            Oops! The page you're looking for seems to have vanished into the digital void.
          </p>
        </div>

        <motion.div
          className="glass rounded-2xl p-8 space-y-6"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex justify-center gap-4 text-white/50">
            <ApperIcon name="Code" size={32} />
            <ApperIcon name="Sparkles" size={32} />
            <ApperIcon name="Zap" size={32} />
          </div>
          <p className="text-white/60 font-body">
            Let's get you back to exploring amazing Webflow tricks and wizardry!
          </p>
        </motion.div>

        <div className="flex gap-4 justify-center">
          <Button
            onClick={() => navigate("/")}
            size="lg"
            variant="primary"
          >
            <ApperIcon name="Home" size={20} className="mr-2" />
            Back to Home
          </Button>
          <Button
            onClick={() => window.history.back()}
            size="lg"
            variant="outline"
          >
            <ApperIcon name="ArrowLeft" size={20} className="mr-2" />
            Go Back
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;