import { Shield, Truck, HeadphonesIcon, RefreshCw } from "lucide-react";

export function AboutSection() {
  const perks = [
    { icon: Truck, title: "Free Shipping", desc: "On all orders over $50. Fast delivery to your door." },
    { icon: Shield, title: "Secure Payments", desc: "Your data is protected with industry-standard encryption." },
    { icon: HeadphonesIcon, title: "24/7 Support", desc: "Our expert team is always here to help you." },
    { icon: RefreshCw, title: "Easy Returns", desc: "30-day hassle-free return policy on all items." },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30 border-t">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">About Millionaire Tech Store</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We are your trusted destination for the latest technology and electronics. Founded in 2018, we have helped
            over 500,000 customers find the perfect tech products at unbeatable prices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
          {perks.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center p-6 rounded-xl bg-background border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-base mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
