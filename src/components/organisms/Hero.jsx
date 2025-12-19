import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [15, -15]), {
    stiffness: 150,
    damping: 30
  });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]), {
    stiffness: 150,
    damping: 30
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const x = e.clientX - centerX;
        const y = e.clientY - centerY;
        
        mouseX.set(x);
        mouseY.set(y);
        setMousePosition({ x, y });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-[#1a0f2e] to-background">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px]"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                className="inline-flex items-center gap-2"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <ApperIcon name="Sparkles" size={28} className="text-accent" />
              </motion.div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight">
                <span className="text-white">WEBFLOW</span>
                <br />
                <span className="gradient-text">TRICKS AND</span>
                <br />
                <span className="text-white">WIZARDRY</span>
              </h1>

              <p className="text-lg sm:text-xl text-white/70 font-body max-w-xl">
                Giving Webflow developers a competitive edge in the industry through interactive tutorials
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button 
                size="lg" 
                className="group"
                onClick={() => window.open("https://www.youtube.com/watch?v=gWVQ9pdNhl", "_blank")}
              >
                GLASSMORPHISM TUTORIAL
                <ApperIcon name="ArrowRight" size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right - 3D Card */}
          <motion.div
            ref={cardRef}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="perspective-container flex items-center justify-center"
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d"
              }}
              className="relative w-full max-w-md aspect-[1.6/1]"
            >
              {/* Card glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-3xl blur-2xl opacity-50"
                animate={{
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Main card */}
              <motion.div
                className="relative w-full h-full rounded-3xl glass border-2 border-white/20 overflow-hidden"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "translateZ(50px)"
                }}
              >
                {/* Card gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-secondary/40" />
                
                {/* Card content */}
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <ApperIcon name="Sparkles" size={40} className="text-white" />
                    </motion.div>
                    <span className="text-white/80 font-display text-sm uppercase tracking-wider">
                      Premium
                    </span>
                  </div>

                  <div className="space-y-4">
                    <motion.div
                      className="text-white/90 font-body text-xl tracking-wider"
                      style={{ transform: "translateZ(20px)" }}
                    >
                      TRICKS
                    </motion.div>
                    
                    <motion.div
                      className="text-white/80 font-body text-lg tracking-widest"
                      style={{ transform: "translateZ(15px)" }}
                    >
                      4323 7645 2826 0713
                    </motion.div>

                    <div className="flex justify-between items-end">
                      <motion.div
                        style={{ transform: "translateZ(10px)" }}
                      >
                        <div className="text-white/60 text-xs font-body">Card Holder</div>
                        <div className="text-white/90 font-body text-sm mt-1">WEBFLOW DEV</div>
                      </motion.div>
                      
                      <motion.div
                        className="flex gap-2"
                        style={{ transform: "translateZ(10px)" }}
                      >
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm"></div>
                        <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm -ml-3"></div>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Animated shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/20 to-white/0"
                  animate={{
                    x: ["-100%", "200%"]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                  style={{ mixBlendMode: "overlay" }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;