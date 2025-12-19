import Header from "@/components/organisms/Header";
import Hero from "@/components/organisms/Hero";
import ContentSection from "@/components/organisms/ContentSection";
import TagCloud from "@/components/organisms/TagCloud";
import Footer from "@/components/organisms/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ContentSection />
        <TagCloud />
      </main>
      <Footer />
    </div>
  );
};

export default Home;