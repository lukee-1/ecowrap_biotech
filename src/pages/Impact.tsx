import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Leaf, CheckCircle } from "lucide-react";

const Impact = () => {
  const plasticProblems = [
    {
      stat: "8M tons",
      description: "of plastic enter our oceans annually"
    },
    {
      stat: "500 years",
      description: "for plastic to decompose naturally"
    },
    {
      stat: "6M monthly",
      description: "plastic usage in India alone"
    },
    {
      stat: "1M deaths",
      description: "of marine animals due to plastic pollution yearly"
    }
  ];

  const ourSolutions = [
    {
      stat: "180 days",
      description: "complete biodegradation of our products"
    },
    {
      stat: "0% toxins",
      description: "no harmful chemicals released during decomposition"
    },
    {
      stat: "100% safe",
      description: "for soil and water after breakdown"
    },
    {
      stat: "50% less",
      description: "carbon footprint compared to plastic production"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 text-primary">
            Environmental Impact
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            The Plastic Crisis
            <span className="hero-text block">& Our Solution</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            Understanding the environmental impact of plastic pollution and how 
            Ecowrap BioTech's sustainable solutions are making a difference.
          </p>
        </div>
      </section>

      {/* Problem Statistics */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-destructive/5 border-y border-destructive/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-destructive mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold text-destructive">
                The Plastic Problem
              </h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The shocking reality of plastic pollution and its impact on our planet
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plasticProblems.map((problem, index) => (
              <Card 
                key={index}
                className="text-center border-destructive/20 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-destructive mb-2">
                    {problem.stat}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {problem.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Plastic vs. Biodegradable
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See the dramatic difference between traditional plastic and our sustainable solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Plastic Problems */}
            <Card className="border-destructive/20">
              <CardHeader>
                <CardTitle className="text-xl text-destructive flex items-center">
                  <AlertTriangle className="w-6 h-6 mr-2" />
                  Traditional Plastic Problems
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">Takes 500+ years to decompose</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">Releases toxic chemicals when breaking down</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">Accumulates in oceans and landfills</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">Harms marine life and ecosystems</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">High carbon footprint in production</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Our Solutions */}
            <Card className="border-primary/20 lg:col-start-2 lg:row-start-1">
              <CardHeader>
                <CardTitle className="text-xl text-primary flex items-center">
                  <Leaf className="w-6 h-6 mr-2" />
                  Ecowrap BioTech Benefits
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">Decomposes completely in just 180 days</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">100% non-toxic, safe for soil and water</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">Leaves no harmful residue behind</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">Supports healthy ecosystems</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">50% lower carbon footprint</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Impact Numbers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Leaf className="w-8 h-8 text-primary mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                Our Positive Impact
              </h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              How choosing Ecowrap BioTech products creates a positive environmental impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ourSolutions.map((solution, index) => (
              <Card 
                key={index}
                className="text-center border-primary/20 bg-primary/5 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {solution.stat}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {solution.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Be Part of the Solution
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every switch to biodegradable packaging makes a difference. Join us in creating 
            a cleaner, greener future for the next generation.
          </p>
          <div className="bg-secondary/50 rounded-lg p-8">
            <div className="text-4xl font-bold text-primary mb-2">
              1 ton of plastic = 2,000 years of pollution
            </div>
            <div className="text-2xl font-semibold text-primary-glow mb-4">
              1 ton of our products = 180 days to nature
            </div>
            <p className="text-muted-foreground">
              Make the switch today and help us reduce plastic pollution one package at a time.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Impact;