import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Store, UtensilsCrossed, Building, Home } from "lucide-react";

const Industries = () => {
  const industries = [
    {
      icon: Store,
      title: "Retailers & Supermarkets",
      description: "Complete packaging solutions for grocery stores, supermarkets, and retail chains.",
      benefits: [
        "Biodegradable shopping bags",
        "Food-safe grocery covers",
        "Custom branded packaging",
        "Bulk pricing available"
      ],
      color: "bg-blue-100 text-blue-800"
    },
    {
      icon: UtensilsCrossed,
      title: "Restaurants & Food Services",
      description: "Food-safe packaging solutions for restaurants, cafes, and food delivery services.",
      benefits: [
        "Compostable takeaway containers",
        "Food-grade carry bags",
        "Custom restaurant branding",
        "Quick turnaround times"
      ],
      color: "bg-green-100 text-green-800"
    },
    {
      icon: Building,
      title: "Corporate Offices",
      description: "Sustainable waste management and packaging solutions for corporate environments.",
      benefits: [
        "Office waste bin liners",
        "Corporate event packaging",
        "Employee eco-education",
        "CSR partnership opportunities"
      ],
      color: "bg-purple-100 text-purple-800"
    },
    {
      icon: Home,
      title: "Eco-Minded Households",
      description: "Everyday biodegradable packaging solutions for environmentally conscious families.",
      benefits: [
        "Home composting friendly",
        "Various size options",
        "Affordable family packs",
        "Easy online ordering"
      ],
      color: "bg-orange-100 text-orange-800"
    }
  ];

  const useCases = [
    {
      industry: "Retail",
      challenge: "High volume of plastic bags leading to environmental concerns",
      solution: "Switched to our biodegradable shopping bags",
      result: "50% reduction in plastic waste, improved brand image"
    },
    {
      industry: "Food Service",
      challenge: "Need for food-safe takeaway packaging",
      solution: "Implemented our compostable food containers",
      result: "Maintained food quality while reducing environmental impact"
    },
    {
      industry: "Corporate",
      challenge: "Meeting sustainability goals and CSR requirements",
      solution: "Adopted our office waste solutions",
      result: "Achieved zero-plastic-to-landfill goal"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 text-primary">
            Industries We Serve
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in leading-tight">
            Sustainable Solutions
            <span className="hero-text block leading-tight">for Every Industry</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            From small businesses to large corporations, we provide tailored biodegradable 
            packaging solutions that meet industry-specific needs.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <Card 
                key={index}
                className="group hover:scale-[1.02] eco-transition gentle-shadow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 eco-transition">
                      <industry.icon className="w-8 h-8 text-primary" />
                    </div>
                    <Badge className={industry.color}>
                      Specialized
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary eco-transition">
                    {industry.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {industry.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm text-primary mb-3">What We Offer:</h4>
                      <div className="space-y-2">
                        {industry.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button asChild className="w-full">
                      <Link to="/contact">
                        Get Industry Quote
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Real Industry Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See how different industries have successfully implemented our sustainable packaging solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <Card 
                key={index}
                className="gentle-shadow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <Badge variant="outline" className="w-fit">
                    {useCase.industry}
                  </Badge>
                  <CardTitle className="text-lg">Case Study</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-sm text-destructive mb-1">Challenge:</h5>
                    <p className="text-sm text-muted-foreground">{useCase.challenge}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm text-primary mb-1">Our Solution:</h5>
                    <p className="text-sm text-muted-foreground">{useCase.solution}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm text-primary-glow mb-1">Result:</h5>
                    <p className="text-sm text-muted-foreground">{useCase.result}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Industries Choose Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We understand that each industry has unique requirements. Here's why we're the trusted choice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center gentle-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">24hr</div>
                <div className="text-sm text-muted-foreground mb-2">Quick Response</div>
                <p className="text-xs">
                  Fast response to quotes and custom requirements
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gentle-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground mb-2">Compliance</div>
                <p className="text-xs">
                  Meet all industry standards and certifications
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gentle-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">50%</div>
                <div className="text-sm text-muted-foreground mb-2">Volume Discounts</div>
                <p className="text-xs">
                  Competitive pricing for bulk orders
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gentle-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <div className="text-sm text-muted-foreground mb-2">Custom Solutions</div>
                <p className="text-xs">
                  Unlimited customization for your specific needs
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Industry?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join leading companies in your industry who have already made the switch 
            to sustainable packaging. Get a custom quote today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="eco-shadow">
              <Link to="/contact">
                Get Custom Industry Quote
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/products">
                View All Products
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Industries;