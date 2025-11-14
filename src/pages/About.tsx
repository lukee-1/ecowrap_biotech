import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Shield, Recycle, Heart } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Leaf,
      title: "100% Biodegradable",
      description: "All our products decompose completely within 180 days, leaving no harmful residue in soil or water."
    },
    {
      icon: Shield,
      title: "Certified Quality",
      description: "Our products meet international standards for biodegradability and safety, with proper certifications."
    },
    {
      icon: Recycle,
      title: "Eco-Friendly Process",
      description: "From production to disposal, our entire process is designed to minimize environmental impact."
    },
    {
      icon: Heart,
      title: "Affordable Solutions",
      description: "Sustainable packaging shouldn't break the bank. We offer competitive pricing without compromising quality."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 text-primary">
            About Ecowrap BioTech
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in leading-tight">
            Pioneering 
            <span className="hero-text block leading-tight">Sustainable Packaging</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            We're on a mission to replace harmful plastic packaging with innovative, 
            biodegradable solutions that protect both your products and our planet.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="gentle-shadow animate-scale-in">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To provide affordable, sustainable, and certified biodegradable packaging 
                  solutions that help businesses and individuals make environmentally conscious 
                  choices without compromising on quality or breaking their budget.
                </p>
              </CardContent>
            </Card>

            <Card className="gentle-shadow animate-scale-in">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To become India's most trusted eco-packaging brand, leading the transformation 
                  towards a plastic-free future where sustainable packaging is the norm, 
                  not the exception, across all industries and households.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Ecowrap BioTech?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine sustainability with practicality to deliver packaging 
              solutions that work for your business and the environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="text-center group hover:scale-105 eco-transition gentle-shadow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 eco-transition">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Story</h2>
            <p className="text-xl text-muted-foreground">
              Born from a passion for environmental responsibility
            </p>
          </div>
          
          <Card className="gentle-shadow">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Ecowrap BioTech was founded with a simple yet powerful vision: to make sustainable 
                packaging accessible to everyone. Witnessing the devastating impact of plastic pollution 
                on our environment, we set out to create biodegradable alternatives that don't compromise 
                on quality or affordability.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Based in Bangalore, we've built our company on the principles of innovation, 
                sustainability, and social responsibility. Every product we create is a step 
                towards a cleaner, greener future for generations to come.
              </p>
              <p className="text-lg text-primary font-semibold">
                Together, we're not just changing packaging – we're changing the world.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;