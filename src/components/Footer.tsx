import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/logo-footer.png" 
                alt="Ecowrap BioTech Logo" 
                className="w-14 h-14 object-contain"
              />
              <span className="text-xl font-bold">Ecowrap BioTech</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Redefining Packaging with Sustainability at the Core. We provide affordable, 
              certified biodegradable packaging solutions for a greener tomorrow.
            </p>
            <div className="text-2xl font-bold text-primary-glow">
              "Let's Go Green Together."
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/about" className="block text-primary-foreground/80 hover:text-primary-foreground eco-transition">
                About Us
              </Link>
              <Link to="/products" className="block text-primary-foreground/80 hover:text-primary-foreground eco-transition">
                Products
              </Link>
              <Link to="/impact" className="block text-primary-foreground/80 hover:text-primary-foreground eco-transition">
                Environmental Impact
              </Link>
              <Link to="/industries" className="block text-primary-foreground/80 hover:text-primary-foreground eco-transition">
                Industries
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-primary-foreground/80 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Bangalore, Karnataka, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>rohitnarayanaug@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>9620003125</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Ecowrap BioTech. All rights reserved. 
            Building a sustainable future, one package at a time.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;