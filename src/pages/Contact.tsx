import { useState } from "react";
import { useForm } from "react-hook-form";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock, Send, Settings } from "lucide-react";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("");
  const [showWebhookSetup, setShowWebhookSetup] = useState(false);
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);
    
    try {
      // If webhook URL is provided, send to Zapier
      if (webhookUrl.trim()) {
        console.log("Sending form data to Zapier webhook:", webhookUrl);
        
        const webhookData = {
          timestamp: new Date().toISOString(),
          customer_name: data.name,
          customer_email: data.email,
          subject: data.subject,
          message: data.message,
          source: "Ecowrap BioTech Contact Form",
          website: window.location.origin
        };

        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          mode: "no-cors", // Handle CORS issues
          body: JSON.stringify(webhookData),
        });

        toast({
          title: "Message Sent Successfully!",
          description: "Your message has been sent to Ecowrap BioTech. We'll get back to you within 24 hours.",
        });
      } else {
        // Fallback: Show message asking for webhook setup
        toast({
          title: "Webhook Setup Required",
          description: "To receive your message, please set up your Zapier webhook URL below.",
          variant: "destructive",
        });
        setShowWebhookSetup(true);
        return;
      }
      
      reset();
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "There was an error sending your message. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["Bangalore, Karnataka", "India"]
    },
    {
      icon: Mail,
      title: "Email",
      details: ["rohitnarayanaug@gmail.com"]
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["9620003125", "9008536726"]
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 2:00 PM"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 text-primary">
            Contact Us
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in leading-tight">
            Let's Go Green
            <span className="hero-text block leading-tight">Together</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            Ready to make the switch to sustainable packaging? Get in touch for 
            custom quotes, bulk pricing, or any questions about our products.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="gentle-shadow animate-scale-in" style={{ animationDelay: "0.1s" }}>
                <CardHeader>
                  <CardTitle className="text-xl">Get in Touch</CardTitle>
                  <CardDescription>
                    Multiple ways to reach us
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-primary mb-1">
                          {info.title}
                        </h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-sm text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="gentle-shadow animate-scale-in" style={{ animationDelay: "0.2s" }}>
                <CardHeader>
                  <CardTitle className="text-xl">Quick Response</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Email Queries</span>
                      <Badge variant="outline" className="text-primary">
                        Within 2 hours
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Phone Calls</span>
                      <Badge variant="outline" className="text-primary">
                        Immediate
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Custom Quotes</span>
                      <Badge variant="outline" className="text-primary">
                        Within 24 hours
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

          </div>
          
          {/* Bulk Orders Card - Centered and Prominent */}
          <div className="mt-8 flex justify-center">
            <Card className="gentle-shadow animate-scale-in bg-primary/5 w-full md:w-3/5 max-w-3xl" style={{ animationDelay: "0.3s" }}>
              <CardContent className="p-8 md:p-12 text-center">
                <h4 className="font-bold text-2xl text-primary mb-4">
                  Ready for Bulk Orders?
                </h4>
                <p className="text-base text-foreground leading-relaxed">
                  We accept orders starting from 100 kg, with competitive bulk pricing available for quantities of 1 ton and above.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Quick answers to common questions about our products and services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="gentle-shadow">
              <CardContent className="p-6">
                <h4 className="font-semibold text-primary mb-2">
                  What's the minimum order quantity?
                </h4>
                <p className="text-sm text-muted-foreground">
                  We accommodate orders from as low as 100 units for sampling, 
                  with bulk discounts starting from 1000 units.
                </p>
              </CardContent>
            </Card>

            <Card className="gentle-shadow">
              <CardContent className="p-6">
                <h4 className="font-semibold text-primary mb-2">
                  How long does delivery take?
                </h4>
                <p className="text-sm text-muted-foreground">
                  Standard orders are delivered within 5-7 business days. 
                  Custom orders may take 10-14 days depending on requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="gentle-shadow">
              <CardContent className="p-6">
                <h4 className="font-semibold text-primary mb-2">
                  Do you offer custom branding?
                </h4>
                <p className="text-sm text-muted-foreground">
                  Yes! We offer custom printing and branding on all our products. 
                  Contact us for design consultation and pricing.
                </p>
              </CardContent>
            </Card>

            <Card className="gentle-shadow">
              <CardContent className="p-6">
                <h4 className="font-semibold text-primary mb-2">
                  Are samples available?
                </h4>
                <p className="text-sm text-muted-foreground">
                  Free samples are available for serious buyers. 
                  Contact us with your requirements and we'll send samples.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;