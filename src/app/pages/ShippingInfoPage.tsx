import { Truck, Clock, MapPin, Package, AlertCircle, CheckCircle2 } from "lucide-react";
import { Separator } from "../components/ui/separator";

const SHIPPING_METHODS = [
  {
    name: "Standard Shipping",
    duration: "5–7 Business Days",
    cost: "Free on orders over $50",
    icon: Truck,
  },
  {
    name: "Express Shipping",
    duration: "2–3 Business Days",
    cost: "$9.99",
    icon: Clock,
  },
  {
    name: "Overnight Shipping",
    duration: "Next Business Day",
    cost: "$24.99",
    icon: Package,
  },
];

const ZONES = [
  { zone: "Local (Birnin Gwari L.G.A)", duration: "1–2 Business Days" },
  { zone: "Within Kaduna State", duration: "2–3 Business Days" },
  { zone: "Other Nigerian States", duration: "3–7 Business Days" },
  { zone: "International", duration: "10–21 Business Days" },
];

export function ShippingInfoPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Shipping Information</h1>
        <p className="text-muted-foreground">
          Everything you need to know about how we ship your orders.
        </p>
      </div>

      {/* Shipping Methods */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Shipping Methods</h2>
        <div className="grid gap-4">
          {SHIPPING_METHODS.map(({ name, duration, cost, icon: Icon }) => (
            <div key={name} className="flex items-start gap-4 p-4 rounded-xl border bg-card">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">{name}</p>
                <p className="text-sm text-muted-foreground">{duration}</p>
                <p className="text-sm font-medium text-primary mt-0.5">{cost}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-8" />

      {/* Delivery Zones */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Delivery Zones</h2>
        <div className="rounded-xl border overflow-hidden">
          {ZONES.map(({ zone, duration }, i) => (
            <div
              key={zone}
              className={`flex items-center justify-between px-5 py-3.5 text-sm ${
                i % 2 === 0 ? "bg-muted/30" : "bg-card"
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span>{zone}</span>
              </div>
              <span className="text-muted-foreground font-medium">{duration}</span>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-8" />

      {/* Important Notes */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Important Notes</h2>
        <div className="space-y-3">
          {[
            "Orders placed before 2:00 PM are processed the same business day.",
            "Delivery times are estimates and may vary due to weather or public holidays.",
            "You will receive a tracking number via email once your order has shipped.",
            "We are not responsible for delays caused by incorrect or incomplete addresses.",
            "Signature may be required for high-value orders.",
          ].map((note) => (
            <div key={note} className="flex items-start gap-2.5 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-muted-foreground">{note}</span>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-8" />

      {/* Contact */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/40 border">
        <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold mb-1">Have a shipping question?</p>
          <p className="text-muted-foreground">
            Contact us at{" "}
            <a href="mailto:millionaireredlion@gmail.com" className="text-primary hover:underline">
              millionaireredlion@gmail.com
            </a>{" "}
            or call <span className="font-medium">08050714164</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
