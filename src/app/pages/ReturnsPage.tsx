import { RotateCcw, CheckCircle2, XCircle, AlertCircle, PackageOpen } from "lucide-react";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";

const STEPS = [
  { step: "1", title: "Initiate Return", desc: "Contact us within 30 days of delivery via email or phone to request a return authorisation." },
  { step: "2", title: "Pack Your Item", desc: "Securely pack the item in its original packaging, including all accessories, manuals, and tags." },
  { step: "3", title: "Ship It Back", desc: "Drop off the package at your nearest courier. We'll provide the return address upon approval." },
  { step: "4", title: "Receive Refund", desc: "Once we inspect the item, your refund is processed within 5–7 business days to your original payment method." },
];

const ELIGIBLE = [
  "Unopened items in original packaging",
  "Defective or damaged items received",
  "Items that don't match the description",
  "Wrong item delivered",
];

const NOT_ELIGIBLE = [
  "Items returned after 30 days",
  "Used, damaged, or modified items",
  "Items missing original packaging or accessories",
  "Digital products or software",
  "Personal hygiene products",
];

export function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <RotateCcw className="h-7 w-7 text-primary" />
          <h1 className="text-3xl font-bold">Returns & Refunds</h1>
        </div>
        <p className="text-muted-foreground">
          We want you to be completely satisfied. If something isn't right, we'll make it right.
        </p>
        <Badge variant="secondary" className="mt-3 text-sm">30-Day Return Window</Badge>
      </div>

      {/* How it works */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">How to Return an Item</h2>
        <div className="space-y-4">
          {STEPS.map(({ step, title, desc }) => (
            <div key={step} className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                {step}
              </div>
              <div className="pb-4 border-b last:border-0 flex-1">
                <p className="font-semibold mb-1">{title}</p>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator className="my-8" />

      {/* Eligibility */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-5">What Can Be Returned?</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <p className="font-medium text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> Eligible for Return
            </p>
            <div className="space-y-2">
              {ELIGIBLE.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="font-medium text-destructive mb-3 flex items-center gap-2">
              <XCircle className="h-4 w-4" /> Not Eligible
            </p>
            <div className="space-y-2">
              {NOT_ELIGIBLE.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm">
                  <XCircle className="h-3.5 w-3.5 text-destructive flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-8" />

      {/* Refund info */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Refund Timeline</h2>
        <div className="rounded-xl border overflow-hidden">
          {[
            { label: "Return Inspection", value: "1–2 Business Days" },
            { label: "Refund Processing", value: "3–5 Business Days" },
            { label: "Bank / Card Credit", value: "2–5 Business Days (varies by bank)" },
          ].map(({ label, value }, i) => (
            <div key={label} className={`flex justify-between px-5 py-3.5 text-sm ${i % 2 === 0 ? "bg-muted/30" : "bg-card"}`}>
              <span className="font-medium">{label}</span>
              <span className="text-muted-foreground">{value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/40 border">
        <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold mb-1">Need to start a return?</p>
          <p className="text-muted-foreground">
            Email us at{" "}
            <a href="mailto:millionaireredlion@gmail.com" className="text-primary hover:underline">
              millionaireredlion@gmail.com
            </a>{" "}
            with your order number and reason for return.
          </p>
        </div>
      </div>
    </div>
  );
}
