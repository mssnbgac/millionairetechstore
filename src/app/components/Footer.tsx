import { useState } from "react";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("Please enter your email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.success("You're subscribed! Thanks for signing up.");
  };

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Millionaire Tech Store</h3>
            <p className="text-muted-foreground text-sm">
              Your trusted destination for the latest technology and electronics. Quality products, competitive prices, and exceptional service.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.facebook.com/ibraheem.yunusa.miloniya" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Facebook className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.instagram.com/ibaraheeemyunusa?igsh=MXhuam9qY2g1ZmJqZg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-medium">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</a></li>
              <li><a href="/shop" className="text-muted-foreground hover:text-foreground transition-colors">Products</a></li>
              <li><a href="/shop" className="text-muted-foreground hover:text-foreground transition-colors">Categories</a></li>
              <li><a href="/deals" className="text-muted-foreground hover:text-foreground transition-colors">Deals</a></li>
              <li><a href="/#about" className="text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="font-medium">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => window.open("mailto:millionaireredlion@gmail.com")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li><Link to="/shipping" className="text-muted-foreground hover:text-foreground transition-colors">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-muted-foreground hover:text-foreground transition-colors">Returns</Link></li>
              <li><Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</Link></li>
              <li><Link to="/support" className="text-muted-foreground hover:text-foreground transition-colors">Support</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-medium">Stay Updated</h4>
            <p className="text-sm text-muted-foreground">
              Subscribe to get updates on new products and exclusive deals.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 font-medium">
                <CheckCircle2 className="h-4 w-4" />
                You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email for newsletter"
                />
                <Button type="submit" size="sm">Subscribe</Button>
              </form>
            )}
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>08050714164</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>millionaireredlion@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>No.6 Kungi Street, Birnin Gwari L.G.A</span>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            © 2025 Millionaire Tech Store. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
