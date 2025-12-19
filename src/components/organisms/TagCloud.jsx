import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Tag from "@/components/atoms/Tag";
import { tagService } from "@/services/api/tagService";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";
import Empty from "@/components/ui/Empty";

const TagCloud = () => {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTags = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await tagService.getFeatured();
      setTags(data);
    } catch (err) {
      setError(err.message || "Failed to load tags");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTags();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadTags} />;
  if (tags.length === 0) return <Empty title="No tags available" />;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section className="relative py-20 bg-[#1a0f2e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-display font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-white/70 font-body text-lg">
            Explore the techniques and tools covered in my tutorials
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {tags.map((tag, index) => (
            <motion.div key={tag.Id} variants={item}>
              <Tag variant={index % 3 === 0 ? "primary" : index % 3 === 1 ? "accent" : "default"}>
                {tag.name}
              </Tag>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TagCloud;