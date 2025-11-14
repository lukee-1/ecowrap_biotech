import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Leaf, Shield, Recycle, Heart, Star, ShoppingBag } from "lucide-react";
import groceryCoverIcon from "@/assets/grocery-cover-icon.png";
import garbageRollIcon from "@/assets/garbage-roll-icon.png";
import carryBagIcon from "@/assets/carry-bag-icon.png";
import customPackagingIcon from "@/assets/custom-packaging-icon.png";

const Index = () => {
  const features = [
    {
      icon: Leaf,
      title: "100% Biodegradable",
      description: "Decomposes completely in 180 days"
    },
    {
      icon: Shield,
      title: "Certified Quality",
      description: "Meets international standards"
    },
    {
      icon: Recycle,
      title: "Eco-Friendly",
      description: "Zero harmful environmental impact"
    },
    {
      icon: Heart,
      title: "Affordable",
      description: "Competitive pricing for all"
    }
  ];

  const stats = [
    { value: "8M tons", label: "Plastic in oceans yearly" },
    { value: "500 years", label: "Plastic decomposition time" },
    { value: "180 days", label: "Our products decompose" },
    { value: "0% toxins", label: "In our breakdown process" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 eco-gradient opacity-5" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 text-primary animate-fade-in">
              🌱 Sustainable Packaging Solutions
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in leading-tight">
              Redefining Packaging with
              <span className="hero-text block leading-tight">Sustainability at the Core</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 animate-fade-in">
              Transform your business with 100% biodegradable packaging solutions that protect 
              your products and our planet. Join the sustainable packaging revolution today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Button asChild size="lg" className="eco-shadow text-lg px-8 py-6">
                <Link to="/products">
                  Explore Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
                <Link to="/contact">
                  Get Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Choose Ecowrap BioTech?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with environmental responsibility 
              to deliver packaging that works for you and the planet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="text-center group hover:scale-105 eco-transition gentle-shadow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 eco-transition leaf-float">
                    <feature.icon className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              The Impact We're Making
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every package matters. See how choosing biodegradable alternatives 
              creates a meaningful environmental impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={index}
                className={`text-center p-8 ${index < 2 ? 'border-destructive/20 bg-destructive/5' : 'border-primary/20 bg-primary/5'} animate-scale-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`text-4xl font-bold mb-2 ${index < 2 ? 'text-destructive' : 'text-primary'}`}>
                  {stat.value}
                </div>
                <p className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Our Product Range
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Complete biodegradable packaging solutions for every need, 
              from grocery bags to custom packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="group hover:scale-105 eco-transition gentle-shadow animate-scale-in">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 eco-transition overflow-hidden">
                  <img src={groceryCoverIcon} alt="Grocery Covers" className="w-10 h-10 object-contain" />
                </div>
                <CardTitle>Grocery Covers</CardTitle>
                <CardDescription>
                  Strong, reliable covers that decompose naturally in 180 days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/products">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:scale-105 eco-transition gentle-shadow animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 eco-transition overflow-hidden">
                  <img src={garbageRollIcon} alt="Garbage Rolls" className="w-10 h-10 object-contain" />
                </div>
                <CardTitle>Garbage Rolls</CardTitle>
                <CardDescription>
                  Heavy-duty, compostable garbage bags for eco-conscious households
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/products">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:scale-105 eco-transition gentle-shadow animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-200 eco-transition overflow-hidden">
                  <img src={carryBagIcon} alt="Eco-Friendly Carry Bags" className="w-10 h-10 object-contain" />
                </div>
                <CardTitle>Eco-Friendly Carry Bags</CardTitle>
                <CardDescription>
                  Durable carry bags made from biodegradable materials for everyday use
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/products">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:scale-105 eco-transition gentle-shadow animate-scale-in" style={{ animationDelay: "0.3s" }}>
              <CardHeader>
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-200 eco-transition overflow-hidden">
                  <img src={customPackagingIcon} alt="Custom Solutions" className="w-10 h-10 object-contain" />
                </div>
                <CardTitle>Custom Solutions</CardTitle>
                <CardDescription>
                  Tailored biodegradable packaging designed for your specific needs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/products">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Trusted by Businesses
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our customers say about switching to sustainable packaging
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="gentle-shadow animate-scale-in">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Ecowrap BioTech's biodegradable packaging has been a game-changer for our pharmacy. 
                  Our customers appreciate the eco-conscious choice, and the products are reliable and affordable."
                </p>
                <div className="font-semibold text-primary">
                  - Aditya, Curevault Pharmacy
                </div>
              </CardContent>
            </Card>

            <Card className="gentle-shadow animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Making the switch to sustainable packaging was seamless with Ecowrap BioTech. 
                  The quality is excellent and our customers love that we're going green!"
                </p>
                <div className="font-semibold text-primary">
                  - Neha Sharma, ReLeaf Mart
                </div>
              </CardContent>
            </Card>

            <Card className="gentle-shadow animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Our restaurant's commitment to sustainability is now complete thanks to Ecowrap BioTech. 
                  Great products, competitive pricing, and outstanding service."
                </p>
                <div className="font-semibold text-primary">
                  - Rohan Kumar, TerraFuel Kitchen
                </div>
              </CardContent>
            </Card>

            <Card className="gentle-shadow animate-scale-in" style={{ animationDelay: "0.3s" }}>
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Ecowrap BioTech's biodegradable solutions align perfectly with our eco-friendly values. 
                  The quality is top-notch and delivery is always on time."
                </p>
                <div className="font-semibold text-primary">
                  - Priya Iyer, Ecovant
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Go Green?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join hundreds of businesses making the switch to sustainable packaging. 
            Get your custom quote today and start your journey towards zero waste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6">
              <Link to="/contact">
                Get Custom Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/about">
                Learn About Us
              </Link>
            </Button>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-2xl font-bold opacity-90">
              "Let's Go Green Together."
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;