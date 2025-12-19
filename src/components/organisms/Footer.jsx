import { motion } from "framer-motion";
import Logo from "@/components/atoms/Logo";
import ApperIcon from "@/components/ApperIcon";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-[#1a0f2e] to-background py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-white/60 font-body text-sm">
              Elevating Webflow development through premium tutorials and interactive learning experiences.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-display font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <a href="#about" className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-body">
                About
              </a>
              <a href="https://www.youtube.com/watch?v=gWVQ9pdNhl" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-body">
                YouTube
              </a>
              <a href="https://www.patreon.com/timothyricks" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-body">
                Patreon
              </a>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-display font-semibold">Connect</h4>
            <div className="flex gap-4">
              <motion.a
                href="https://dribbble.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <ApperIcon name="Dribbble" size={18} />
              </motion.a>
              <motion.a
                href="https://www.youtube.com/watch?v=gWVQ9pdNhl"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <ApperIcon name="Youtube" size={18} />
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <ApperIcon name="Instagram" size={18} />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm font-body">
            © {currentYear} Webflow Tricks. All rights reserved.
          </p>
          <p className="text-white/50 text-sm font-body">
            Made with <span className="text-accent">♥</span> using React + Vite
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;