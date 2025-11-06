import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MembershipTiers from "@/components/MembershipTiers";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <MembershipTiers />
      <Features />
      <Footer />
    </div>
  );
};

export default Index;
