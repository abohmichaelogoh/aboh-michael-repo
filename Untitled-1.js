import Navigation from "@/components/ui/navigation";
import HeroSection from "@/components/hero-section";
import { Card, CardContent } from "@/components/ui/card";
import { Users, BookOpen, Star, Trophy, Globe, Zap } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Users,
      title: "Connect with Peers",
      description: "Join study groups and collaborate with students worldwide",
    },
    {
      icon: BookOpen,
      title: "Interactive Modules",
      description: "Access hundreds of learning modules across various subjects",
    },
    {
      icon: Star,
      title: "Track Progress",
      description: "Monitor your learning journey with detailed analytics",
    },
    {
      icon: Trophy,
      title: "Achieve Goals",
      description: "Earn badges and certificates as you complete courses",
    },
    {
      icon: Globe,
      title: "Global Community",
      description: "Learn from students and educators around the world",
    },
    {
      icon: Zap,
      title: "Fast Learning",
      description: "Accelerated learning paths tailored to your pace",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      
      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-primary">
                Study Guild
              </span>
              ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the features that make learning collaborative and effective
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-elegant hover:shadow-glow transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-gradient-primary rounded-full group-hover:scale-110 transition-transform">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
