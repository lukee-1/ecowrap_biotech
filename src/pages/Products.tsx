import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import groceryCoverIcon from "@/assets/grocery-cover-icon.png";
import garbageRollIcon from "@/assets/garbage-roll-icon.png";
import carryBagIcon from "@/assets/carry-bag-icon.png";
import customPackagingIcon from "@/assets/custom-packaging-icon.png";

const Products = () => {
  const products = [
    {
      iconImage: groceryCoverIcon,
      name: "Biodegradable Grocery Covers",
      description: "Strong, reliable covers for groceries that decompose naturally within 180 days. Perfect for supermarkets and retail stores.",
      features: ["100% Compostable", "Food Safe", "Various Sizes", "Custom Branding"],
      color: "bg-green-100 text-green-800"
    },
    {
      iconImage: garbageRollIcon,
      name: "Compostable Garbage Rolls",
      description: "Heavy-duty garbage bags that break down completely in composting conditions. Ideal for households and offices.",
      features: ["Leak-Proof", "Strong Seal", "Multiple Sizes", "Compost Certified"],
      color: "bg-blue-100 text-blue-800"
    },
    {
      iconImage: carryBagIcon,
      name: "Eco-Friendly Carry Bags",
      description: "Durable carry bags made from biodegradable materials. Perfect for shopping and everyday use.",
      features: ["High Load Capacity", "Comfortable Handles", "Biodegradable", "Reusable"],
      color: "bg-purple-100 text-purple-800"
    },
    {
      iconImage: customPackagingIcon,
      name: "Customized Packaging Solutions",
      description: "Tailor-made biodegradable packaging solutions designed specifically for your business needs.",
      features: ["Custom Design", "Brand Integration", "Volume Discounts", "Quick Turnaround"],
      color: "bg-orange-100 text-orange-800"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 text-primary">
            Our Products
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Sustainable Packaging
            <span className="hero-text block">Solutions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            Discover our complete range of biodegradable packaging products designed 
            to meet your needs while protecting the environment.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <Card 
                key={index}
                className="group hover:scale-[1.02] eco-transition gentle-shadow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 eco-transition overflow-hidden">
                      <img 
                        src={product.iconImage} 
                        alt={product.name}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <Badge className={product.color}>
                      Eco-Friendly
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary eco-transition">
                    {product.name}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm text-primary mb-2">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {product.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Our Products Stand Out
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every product is designed with sustainability, quality, and affordability in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center gentle-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">180</div>
                <div className="text-sm text-muted-foreground mb-2">Days to Decompose</div>
                <p className="text-sm">
                  Our products break down completely in just 6 months, 
                  leaving no harmful residue.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gentle-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground mb-2">Food Safe</div>
                <p className="text-sm">
                  All our products are completely safe for food contact 
                  and won't leach harmful chemicals.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center gentle-shadow">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">50%</div>
                <div className="text-sm text-muted-foreground mb-2">Cost Effective</div>
                <p className="text-sm">
                  Our efficient production keeps costs competitive 
                  with traditional plastic packaging.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make the Switch?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of businesses already using our sustainable packaging solutions. 
            Get in touch for custom quotes and bulk pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="eco-shadow">
              <Link to="/contact">
                Get Custom Quote
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/impact">
                Learn About Impact
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;