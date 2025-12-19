import { motion } from "framer-motion";

const ContentSection = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-background to-[#1a0f2e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-display font-bold text-white">
                YouTube Tutorials
              </h3>
              <p className="text-white/70 font-body leading-relaxed">
                Learn how to build this and many other interactions on my YouTube Channel at{" "}
                <a
                  href="https://www.youtube.com/watch?v=gWVQ9pdNhl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-accent transition-colors duration-200 underline"
                >
                  https://www.youtube.com/watch?v=gWVQ9pdNhl
                </a>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-display font-bold text-white">
                Patreon Exclusives
              </h3>
              <p className="text-white/70 font-body leading-relaxed">
                Learn how to build a working CMS Pricing Calculator and other Javascript lessons on my Patreon at{" "}
                <a
                  href="https://www.patreon.com/timothyricks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-accent transition-colors duration-200 underline"
                >
                  https://www.patreon.com/timothyricks
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;